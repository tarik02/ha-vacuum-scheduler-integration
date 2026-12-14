import type { NormalizedVacuumSchedulerCardConfig } from '../../card-config';
import { normalizeVacuumSchedulerCardConfig } from '../../card-config';
import { createVacuumSchedulerPlan } from '../../cleaning-plan';
import type {
  CleaningFavorite,
  VacuumSchedulerPlanStep,
  VacuumSchedulerRoom,
  VacuumSchedulerRunSource,
  VacuumSchedulerScheduleItem,
  VacuumSchedulerState,
} from '../../domain';
import {
  appendCleaningPlan,
  cancelActiveRun,
  dismissToday,
  finishCurrentRunStep,
  markRoomsClean,
  removePendingRunStep,
  reorderPendingRunSteps,
  setActiveRunStatus,
  skipRoomsToday,
  startCleaningPlan,
} from '../scheduler-state-ops';
import type {
  SchedulerBackend,
  SchedulerBackendSeedState,
  VacuumSchedulerGlobalPatch,
} from './scheduler-backend';

function copySchedulerStateSnapshot(state: VacuumSchedulerState): VacuumSchedulerState {
  return {
    ...state,
    due_room_ids: [...state.due_room_ids],
    room_order: [...state.room_order],
    rooms: state.rooms.map((room) => ({ ...room })),
    schedule: state.schedule.map((item) => ({ ...item, days: [...item.days] })),
    active_run: state.active_run
      ? {
          ...state.active_run,
          steps: state.active_run.steps.map((step) =>
            step.kind === 'vacuum' ? { ...step } : { ...step },
          ),
        }
      : null,
    ...(state.vacuum_status ? { vacuum_status: { ...state.vacuum_status } } : {}),
  };
}

export type MockSchedulerBackendAction = {
  id: string;
  timestamp: string;
  type: string;
  payload: Record<string, unknown>;
  previousState?: VacuumSchedulerState;
  nextState?: VacuumSchedulerState;
};

const MAX_ACTION_HISTORY = 200;

type MockSchedulerDelayConfig = {
  delayMs: number;
  jitterMs: number;
};

function readDelayValue(value: number | undefined, fallbackValue: number): number {
  if (value === undefined || !Number.isFinite(value)) {
    return fallbackValue;
  }
  return Math.max(0, Math.floor(value));
}

function waitWithJitter(delayMs: number, jitterMs: number): Promise<void> {
  const normalizedDelay = Math.max(0, Math.floor(delayMs));
  const normalizedJitter = Math.max(0, Math.floor(jitterMs));
  if (normalizedDelay === 0 && normalizedJitter === 0) {
    return Promise.resolve();
  }

  const jitterOffset =
    normalizedJitter === 0
      ? 0
      : Math.floor(Math.random() * normalizedJitter * 2 - normalizedJitter);
  return new Promise((resolve) => {
    setTimeout(resolve, Math.max(0, normalizedDelay + jitterOffset));
  });
}

export class MockSchedulerBackend implements SchedulerBackend {
  private readonly listeners = new Set<(state: SchedulerBackendSeedState) => void>();

  private readonly actionListeners = new Set<(entry: MockSchedulerBackendAction) => void>();

  private readonly actionHistory: MockSchedulerBackendAction[] = [];

  private readonly onCommand?: (
    message: Record<string, unknown>,
    previousState: VacuumSchedulerState | undefined,
    nextState: VacuumSchedulerState | undefined,
  ) => void;

  private state: VacuumSchedulerState | undefined;

  private readonly config: NormalizedVacuumSchedulerCardConfig;

  private readonly schedulerId: string | undefined;

  private readonly loading: boolean;

  private readonly errorMessage: string | undefined;

  private readonly isPreview: boolean;

  private delayConfig: MockSchedulerDelayConfig = {
    delayMs: 0,
    jitterMs: 0,
  };

  private runSequence = 0;

  constructor(
    state: VacuumSchedulerState | undefined,
    config: NormalizedVacuumSchedulerCardConfig,
    options?: {
      schedulerId?: string;
      loading?: boolean;
      errorMessage?: string;
      onCommand?: (
        message: Record<string, unknown>,
        previousState: VacuumSchedulerState | undefined,
        nextState: VacuumSchedulerState | undefined,
      ) => void;
    },
  ) {
    this.state = state ? copySchedulerStateSnapshot(state) : undefined;
    this.config = normalizeVacuumSchedulerCardConfig(config);
    this.schedulerId = options?.schedulerId;
    this.loading = options?.loading ?? false;
    this.errorMessage = options?.errorMessage;
    this.isPreview = options !== undefined;
    this.onCommand = options?.onCommand;
  }

  setArtificialDelay(delayMs: number, jitterMs: number): void {
    this.delayConfig = {
      delayMs: readDelayValue(delayMs, 0),
      jitterMs: readDelayValue(jitterMs, 0),
    };
  }

  getArtificialDelay(): MockSchedulerDelayConfig {
    return { ...this.delayConfig };
  }

  subscribeToActions(listener: (entry: MockSchedulerBackendAction) => void): () => void {
    this.actionListeners.add(listener);
    return () => {
      this.actionListeners.delete(listener);
    };
  }

  getActionHistory(): MockSchedulerBackendAction[] {
    return this.actionHistory.map((entry) => ({
      ...entry,
      payload: { ...entry.payload },
      previousState: entry.previousState
        ? copySchedulerStateSnapshot(entry.previousState)
        : undefined,
      nextState: entry.nextState ? copySchedulerStateSnapshot(entry.nextState) : undefined,
    }));
  }

  getState = (): SchedulerBackendSeedState => {
    return this.buildSeedState();
  };

  subscribe = (listener: (state: SchedulerBackendSeedState) => void): (() => void) => {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  };

  async updateGlobal(
    _schedulerId: string,
    config: VacuumSchedulerGlobalPatch,
  ): Promise<VacuumSchedulerState> {
    const updateFavorites = (favorites: CleaningFavorite[] = []) => {
      if (!config.save_favorite) {
        return favorites.filter((item) => item.name !== config.delete_favorite);
      }
      const { name, steps, previous } = config.save_favorite;
      if (!previous) return [...favorites, { name, steps }];
      return favorites.map((item) => (item.name === previous.name ? { name, steps } : item));
    };
    return await this.applyAndNotify(
      { type: 'vacuum_scheduler/update_global', config },
      (state) => ({
        ...state,
        favorites: updateFavorites(state.favorites),
        ...(config.enabled === undefined ? {} : { enabled: config.enabled }),
        ...(config.mop_after_vacuum_strategy === undefined
          ? {}
          : { mop_after_vacuum_strategy: config.mop_after_vacuum_strategy }),
        ...(config.room_order === undefined ? {} : { room_order: [...config.room_order] }),
        ...(config.schedule === undefined
          ? {}
          : {
              schedule: config.schedule.map((item): VacuumSchedulerScheduleItem => ({
                ...item,
                days: [...item.days],
              })),
            }),
      }),
    );
  }

  async updateRoom(
    _schedulerId: string,
    roomId: string,
    patch: Partial<VacuumSchedulerRoom>,
  ): Promise<VacuumSchedulerState> {
    return await this.applyAndNotify(
      { type: 'vacuum_scheduler/update_room', room_id: roomId, config: patch },
      (state) => ({
        ...state,
        rooms: state.rooms.map((room) => (room.id === roomId ? { ...room, ...patch } : room)),
      }),
    );
  }

  async markRoomClean(_schedulerId: string, roomId: string): Promise<VacuumSchedulerState> {
    return await this.applyAndNotify(
      { type: 'vacuum_scheduler/mark_room_clean', room_ids: [roomId] },
      (state) => markRoomsClean(state, [roomId], new Date().toISOString()),
    );
  }

  async skipRoomToday(_schedulerId: string, roomId: string): Promise<VacuumSchedulerState> {
    return await this.applyAndNotify(
      { type: 'vacuum_scheduler/skip_rooms_today', room_ids: [roomId] },
      (state) => skipRoomsToday(state, [roomId], new Date().toISOString().slice(0, 10)),
    );
  }

  async dismissToday(_schedulerId: string): Promise<VacuumSchedulerState> {
    return await this.applyAndNotify({ type: 'vacuum_scheduler/dismiss_today' }, (state) =>
      dismissToday(state),
    );
  }

  async previewPlan(_schedulerId: string, roomIds: string[]): Promise<VacuumSchedulerPlanStep[]> {
    await waitWithJitter(this.delayConfig.delayMs, this.delayConfig.jitterMs);
    const state = this.requireState();
    const snapshot = copySchedulerStateSnapshot(state);
    const steps = createVacuumSchedulerPlan(state, roomIds);
    this.recordAction(
      { type: 'vacuum_scheduler/preview_plan', room_ids: [...roomIds] },
      snapshot,
      snapshot,
    );
    return steps.map((step) => (step.kind === 'vacuum' ? { ...step } : { ...step }));
  }

  async startPlan(
    _schedulerId: string,
    source: VacuumSchedulerRunSource,
    steps: VacuumSchedulerPlanStep[],
  ): Promise<VacuumSchedulerState> {
    this.runSequence += 1;
    const runId = `run-${Date.now()}-${this.runSequence}`;
    return await this.applyAndNotify(
      { type: 'vacuum_scheduler/start_plan', source, steps },
      (state) => startCleaningPlan(state, source, steps, new Date().toISOString(), runId),
    );
  }

  async appendSteps(
    _schedulerId: string,
    runId: string,
    steps: VacuumSchedulerPlanStep[],
  ): Promise<VacuumSchedulerState> {
    return await this.applyAndNotify(
      { type: 'vacuum_scheduler/append_steps', run_id: runId, steps },
      (state) => appendCleaningPlan(state, runId, steps),
    );
  }

  async reorderPendingSteps(
    _schedulerId: string,
    runId: string,
    stepIds: string[],
  ): Promise<VacuumSchedulerState> {
    return await this.applyAndNotify(
      { type: 'vacuum_scheduler/reorder_pending_steps', run_id: runId, step_ids: stepIds },
      (state) => reorderPendingRunSteps(state, runId, stepIds),
    );
  }

  async removePendingStep(
    _schedulerId: string,
    runId: string,
    stepId: string,
  ): Promise<VacuumSchedulerState> {
    return await this.applyAndNotify(
      { type: 'vacuum_scheduler/remove_pending_step', run_id: runId, step_id: stepId },
      (state) => removePendingRunStep(state, runId, stepId),
    );
  }

  async skipCurrentStep(
    _schedulerId: string,
    runId: string,
    stepId: string,
  ): Promise<VacuumSchedulerState> {
    return await this.applyAndNotify(
      { type: 'vacuum_scheduler/skip_current_step', run_id: runId, step_id: stepId },
      (state) => finishCurrentRunStep(state, runId, stepId, 'skipped'),
    );
  }

  async markCurrentStepDone(
    _schedulerId: string,
    runId: string,
    stepId: string,
  ): Promise<VacuumSchedulerState> {
    return await this.applyAndNotify(
      { type: 'vacuum_scheduler/mark_current_step_done', run_id: runId, step_id: stepId },
      (state) => finishCurrentRunStep(state, runId, stepId, 'done'),
    );
  }

  async pauseActiveRun(_schedulerId: string, runId: string): Promise<VacuumSchedulerState> {
    return await this.applyAndNotify(
      { type: 'vacuum_scheduler/pause_run', run_id: runId },
      (state) => setActiveRunStatus(state, runId, 'pause_requested'),
    );
  }

  async resumeActiveRun(_schedulerId: string, runId: string): Promise<VacuumSchedulerState> {
    return await this.applyAndNotify(
      { type: 'vacuum_scheduler/resume_run', run_id: runId },
      (state) => setActiveRunStatus(state, runId, 'resume_requested'),
    );
  }

  async cancelActiveRun(_schedulerId: string, runId: string): Promise<VacuumSchedulerState> {
    return await this.applyAndNotify(
      { type: 'vacuum_scheduler/cancel_run', run_id: runId },
      (state) => cancelActiveRun(state, runId),
    );
  }

  async sendVacuumHome(_schedulerId: string, runId: string): Promise<VacuumSchedulerState> {
    return await this.applyAndNotify(
      { type: 'vacuum_scheduler/send_home', run_id: runId },
      (state) => setActiveRunStatus(state, runId, 'home_requested'),
    );
  }

  private requireState(): VacuumSchedulerState {
    if (!this.state) {
      throw new Error('Mock state is not configured.');
    }
    return this.state;
  }

  private async applyAndNotify(
    command: Record<string, unknown>,
    reducer: (state: VacuumSchedulerState) => VacuumSchedulerState,
  ): Promise<VacuumSchedulerState> {
    await waitWithJitter(this.delayConfig.delayMs, this.delayConfig.jitterMs);
    const previousState = copySchedulerStateSnapshot(this.requireState());
    const nextState = reducer(this.requireState());
    this.state = nextState;
    this.recordAction(command, previousState, nextState);
    const seedState = this.buildSeedState();
    for (const listener of this.listeners) {
      listener(seedState);
    }
    return copySchedulerStateSnapshot(nextState);
  }

  private recordAction(
    command: Record<string, unknown>,
    previousState: VacuumSchedulerState,
    nextState: VacuumSchedulerState,
  ): void {
    const actionEntry: MockSchedulerBackendAction = {
      id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
      timestamp: new Date().toISOString(),
      type: String(command.type),
      payload: { ...command },
      previousState: copySchedulerStateSnapshot(previousState),
      nextState: copySchedulerStateSnapshot(nextState),
    };
    this.actionHistory.push(actionEntry);
    if (this.actionHistory.length > MAX_ACTION_HISTORY) {
      this.actionHistory.shift();
    }
    this.actionListeners.forEach((listener) => listener(actionEntry));
    this.onCommand?.(command, previousState, nextState);
  }

  private buildSeedState(): SchedulerBackendSeedState {
    const schedulerState = this.state ? copySchedulerStateSnapshot(this.state) : undefined;
    const schedulerId = this.schedulerId ?? schedulerState?.scheduler_id;
    const title = schedulerState?.scheduler_name ?? 'Vacuum Scheduler';
    return {
      config: this.config,
      summaries: schedulerState
        ? [
            {
              scheduler_id: schedulerId ?? 'scheduler-1',
              title,
              vacuum_entity: schedulerState.vacuum_entity,
            },
          ]
        : [],
      selectedSchedulerId: schedulerId,
      schedulerState,
      loading: this.loading,
      errorMessage: this.errorMessage,
      hasLoadedInitialState: schedulerState !== undefined || this.isPreview,
    };
  }
}
