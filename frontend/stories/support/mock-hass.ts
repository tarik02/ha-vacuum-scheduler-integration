import { createVacuumSchedulerPlan } from '../../src/cleaning-plan';
import type {
  VacuumSchedulerPlanStep,
  VacuumSchedulerRoom,
  VacuumSchedulerRunSource,
  VacuumSchedulerState,
} from '../../src/domain';
import type { HomeAssistantWithConnection } from '../../src/ha-client';
import {
  appendCleaningPlan,
  cancelActiveRun,
  dismissToday,
  markRoomsClean,
  removePendingRunStep,
  reorderPendingRunSteps,
  setActiveRunStatus,
  skipRoomsToday,
  startCleaningPlan,
} from '../../src/state/scheduler-state-ops';

export interface MockHassCommandHooks {
  onCommand?: (
    message: Record<string, unknown>,
    previousState: VacuumSchedulerState | undefined,
    nextState: VacuumSchedulerState | undefined,
  ) => void;
}

function cloneState(state: VacuumSchedulerState): VacuumSchedulerState {
  return structuredClone(state);
}

function cloneForHook(state: VacuumSchedulerState | undefined): VacuumSchedulerState | undefined {
  return state ? cloneState(state) : undefined;
}

export function createMockHass(
  seedState: VacuumSchedulerState | undefined,
  hooks: MockHassCommandHooks = {},
): HomeAssistantWithConnection | undefined {
  if (!seedState) {
    return { states: {} };
  }

  let state = cloneState(seedState);
  let runSequence = 0;

  return {
    connection: {
      async sendMessagePromise<T>(message: Record<string, unknown>): Promise<T> {
        const messageType = String(message.type ?? '');
        const previousState = cloneState(state);
        let response: unknown;

        switch (messageType) {
          case 'vacuum_scheduler/list':
            response = [
              {
                scheduler_id: state.scheduler_id ?? 'scheduler-1',
                title: state.scheduler_name ?? 'Demo Scheduler',
                vacuum_entity: state.vacuum_entity,
              },
            ];
            break;
          case 'vacuum_scheduler/get_state':
            response = cloneState(state);
            break;
          case 'vacuum_scheduler/update_global':
            state = {
              ...state,
              ...(message.config as Partial<VacuumSchedulerState>),
            };
            response = cloneState(state);
            break;
          case 'vacuum_scheduler/update_room': {
            const roomId = String(message.room_id ?? '');
            state = {
              ...state,
              rooms: state.rooms.map((room) =>
                room.id === roomId
                  ? { ...room, ...(message.config as Partial<VacuumSchedulerRoom>) }
                  : room,
              ),
            };
            response = cloneState(state);
            break;
          }
          case 'vacuum_scheduler/mark_room_clean': {
            const roomIds = (message.room_ids as string[]) ?? [];
            state = markRoomsClean(state, roomIds, '2026-05-02T08:00:00+00:00');
            response = cloneState(state);
            break;
          }
          case 'vacuum_scheduler/skip_rooms_today': {
            const roomIds = (message.room_ids as string[]) ?? [];
            state = skipRoomsToday(state, roomIds, '2026-05-02');
            response = cloneState(state);
            break;
          }
          case 'vacuum_scheduler/dismiss_today':
            state = dismissToday(state);
            response = cloneState(state);
            break;
          case 'vacuum_scheduler/preview_plan':
            response = createVacuumSchedulerPlan(state, (message.room_ids as string[]) ?? []);
            break;
          case 'vacuum_scheduler/start_plan': {
            runSequence += 1;
            state = startCleaningPlan(
              state,
              message.source as VacuumSchedulerRunSource,
              message.steps as VacuumSchedulerPlanStep[],
              '2026-05-02T08:15:00+00:00',
              `run-story-${runSequence}`,
            );
            response = cloneState(state);
            break;
          }
          case 'vacuum_scheduler/append_steps':
            state = appendCleaningPlan(
              state,
              String(message.run_id ?? ''),
              message.steps as VacuumSchedulerPlanStep[],
            );
            response = cloneState(state);
            break;
          case 'vacuum_scheduler/reorder_pending_steps':
            state = reorderPendingRunSteps(
              state,
              String(message.run_id ?? ''),
              (message.step_ids as string[]) ?? [],
            );
            response = cloneState(state);
            break;
          case 'vacuum_scheduler/remove_pending_step':
            state = removePendingRunStep(
              state,
              String(message.run_id ?? ''),
              String(message.step_id ?? ''),
            );
            response = cloneState(state);
            break;
          case 'vacuum_scheduler/pause_run':
            state = setActiveRunStatus(
              state,
              String(message.run_id ?? ''),
              'pause_requested',
            );
            response = cloneState(state);
            break;
          case 'vacuum_scheduler/resume_run':
            state = setActiveRunStatus(
              state,
              String(message.run_id ?? ''),
              'resume_requested',
            );
            response = cloneState(state);
            break;
          case 'vacuum_scheduler/send_home':
            state = setActiveRunStatus(
              state,
              String(message.run_id ?? ''),
              'home_requested',
            );
            response = cloneState(state);
            break;
          case 'vacuum_scheduler/cancel_run':
            state = cancelActiveRun(state, String(message.run_id ?? ''));
            response = cloneState(state);
            break;
          case 'vacuum_scheduler/debug_apply_room_config':
            response = {
              applied: true,
              applied_properties: [
                { key: 'fan_power', value: 101 },
                { key: 'water_grade', value: 12 },
              ],
              room_name: state.rooms.find((room) => room.id === message.room_id)?.name ?? 'unknown',
              vacuum_snapshot: {
                battery: state.vacuum_status?.battery_level ?? 'unknown',
                state: state.vacuum_status?.state ?? 'unknown',
              },
            };
            break;
          default:
            response = cloneState(state);
        }

        hooks.onCommand?.({ ...message, type: messageType }, previousState, cloneForHook(state));
        return response as T;
      },
    },
    states: {},
  };
}
