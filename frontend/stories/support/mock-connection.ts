import * as v from 'valibot';
import { createVacuumSchedulerPlan } from '../../src/cleaning-plan';
import {
  planStep,
  schedulerSchema,
  type VacuumSchedulerState,
  type VacuumSchedulerRunStep,
} from '../../src/domain';
import type { StoryFixture } from '../fixtures/vacuum-scheduler-card.fixtures';

export interface MockSchedulerBackendAction {
  id: string;
  timestamp: string;
  type: string;
  payload: Record<string, unknown>;
  previousState: VacuumSchedulerState;
  nextState: VacuumSchedulerState;
}

const reference = v.object({ id: v.string(), revision: v.number() });
const steps = v.array(planStep);
const strings = v.array(v.string());
let sequence = 0;

function simulate(state: VacuumSchedulerState, message: Record<string, unknown>) {
  const run = state.active_run;
  const now = new Date().toISOString();
  switch (message.type) {
    case 'vacuum_scheduler/update_global':
      return v.parse(schedulerSchema, {
        ...state,
        ...v.parse(v.record(v.string(), v.unknown()), message.config),
      });
    case 'vacuum_scheduler/update_room':
      return v.parse(schedulerSchema, {
        ...state,
        rooms: state.rooms.map((room) =>
          room.id === message.room_id
            ? { ...room, ...v.parse(v.record(v.string(), v.unknown()), message.config) }
            : room,
        ),
      });
    case 'vacuum_scheduler/mark_room_clean': {
      const ids = v.parse(strings, message.room_ids);
      state.rooms
        .filter((room) => ids.includes(room.id))
        .forEach((room) => {
          room.due = false;
          room.skipped_date = null;
          room.last_cleaned = now;
        });
      state.due_room_ids = state.due_room_ids.filter((id) => !ids.includes(id));
      break;
    }
    case 'vacuum_scheduler/dismiss_today':
      state.dismissed_today = true;
      break;
    case 'vacuum_scheduler/save_favorite':
    case 'vacuum_scheduler/delete_favorite': {
      const draft =
        message.type === 'vacuum_scheduler/save_favorite'
          ? v.parse(
              v.object({ name: v.string(), steps, previous: v.optional(reference) }),
              message.favorite,
            )
          : undefined;
      const ref = draft ? draft.previous : v.parse(reference, message.reference);
      const favorites = (state.favorites ??= []);
      const position = ref
        ? favorites.findIndex((item) => item.id === ref.id && item.revision === ref.revision)
        : favorites.length;
      if (position < 0) throw new Error('favorite_changed');
      if (draft) {
        if (
          favorites.some(
            (item, i) => i !== position && item.name.toLowerCase() === draft.name.toLowerCase(),
          )
        )
          throw new Error('favorite_exists');
        favorites.splice(position, 1, {
          id: ref?.id ?? String(++sequence),
          revision: (ref?.revision ?? 0) + 1,
          name: draft.name,
          steps: draft.steps,
        });
      } else favorites.splice(position, 1);
      break;
    }
    case 'vacuum_scheduler/start_plan':
    case 'vacuum_scheduler/append_steps': {
      const next = v.parse(steps, message.steps).map((step): VacuumSchedulerRunStep => {
        const room = state.rooms.find((item) => item.id === step.room_id);
        if (!room) throw new Error('unknown_room');
        return {
          ...step,
          step_id: String(++sequence),
          room_name: room.name,
          segment_id: room.segment_id,
          status: 'pending',
        };
      });
      if (run) run.steps.push(...next);
      else {
        next[0].status = 'running';
        state.active_run = {
          run_id: String(++sequence),
          source: 'custom',
          started_at: now,
          current_step_id: next[0].step_id,
          steps: next,
          status: 'running',
          available_actions: ['pause', 'cancel', 'home'],
        };
      }
      break;
    }
    default: {
      if (!run || message.run_id !== run.run_id) throw new Error('run_changed');
      switch (message.type) {
        case 'vacuum_scheduler/pause_run':
          run.status = 'paused';
          run.available_actions = ['resume', 'home', 'cancel'];
          break;
        case 'vacuum_scheduler/resume_run':
          run.status = 'running';
          run.available_actions = ['pause', 'home', 'cancel'];
          break;
        case 'vacuum_scheduler/send_home':
          run.status = 'paused_at_home';
          run.available_actions = ['resume', 'cancel'];
          break;
        case 'vacuum_scheduler/cancel_run':
          state.active_run = null;
          break;
        case 'vacuum_scheduler/remove_pending_step':
          run.steps = run.steps.filter((step) => step.step_id !== message.step_id);
          break;
        case 'vacuum_scheduler/reorder_pending_steps': {
          const ids = v.parse(strings, message.step_ids);
          const pending = run.steps
            .filter((step) => step.status === 'pending')
            .sort((a, b) => ids.indexOf(a.step_id) - ids.indexOf(b.step_id));
          run.steps = run.steps.map((step) =>
            step.status === 'pending' ? pending.shift()! : step,
          );
          break;
        }
        case 'vacuum_scheduler/skip_current_step':
        case 'vacuum_scheduler/mark_current_step_done': {
          const step = run.steps.find((candidate) => candidate.step_id === message.step_id);
          if (!step) throw new Error('step_changed');
          step.status = message.type === 'vacuum_scheduler/skip_current_step' ? 'skipped' : 'done';
          run.current_step_id = null;
          break;
        }
        default:
          throw new Error('invalid_format');
      }
    }
  }
  return state;
}

export function createMockConnection(fixture: StoryFixture) {
  let state = fixture.state;
  let delay = { delayMs: 0, jitterMs: 0 };
  const listeners = new Set<(data: unknown) => void>();
  const actions = new Set<(entry: MockSchedulerBackendAction) => void>();
  const history: MockSchedulerBackendAction[] = [];
  return {
    getArtificialDelay: () => delay,
    setArtificialDelay: (delayMs: number, jitterMs: number) => {
      delay = { delayMs, jitterMs };
    },
    getActionHistory: () => history,
    subscribeToActions(listener: (entry: MockSchedulerBackendAction) => void) {
      actions.add(listener);
      return () => {
        actions.delete(listener);
      };
    },
    async subscribeMessage(listener: (data: unknown) => void) {
      if (fixture.preview?.errorMessage) throw new Error(fixture.preview.errorMessage);
      listeners.add(listener);
      if (!fixture.preview?.loading) listener(state ? [state] : []);
      return () => {
        listeners.delete(listener);
      };
    },
    async sendMessagePromise(message: Record<string, unknown>) {
      if (!state) throw new Error('scheduler_unavailable');
      const ms = delay.delayMs + (Math.random() * 2 - 1) * delay.jitterMs;
      if (ms > 0) await new Promise((resolve) => setTimeout(resolve, ms));
      if (message.type === 'vacuum_scheduler/preview_plan')
        return createVacuumSchedulerPlan(state, v.parse(strings, message.room_ids));
      const previousState = state;
      try {
        state = simulate(structuredClone(previousState), message);
      } catch (error) {
        if (error instanceof Error)
          return Promise.reject({ code: error.message, message: error.message });
        throw error;
      }
      const action = {
        type: String(message.type),
        id: String(++sequence),
        timestamp: new Date().toISOString(),
        payload: message,
        previousState,
        nextState: state,
      };
      history.push(action);
      if (history.length > 50) history.shift();
      actions.forEach((listener) => listener(action));
      for (const listener of listeners) listener([state]);
      return state;
    },
  };
}
