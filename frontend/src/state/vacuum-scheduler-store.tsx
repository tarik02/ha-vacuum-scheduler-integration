import { createContext, useContext, type ReactNode } from 'react';
import { useSyncExternalStoreWithSelector } from 'use-sync-external-store/with-selector';
import {
  normalizeVacuumSchedulerCardConfig,
  type NormalizedVacuumSchedulerCardConfig,
} from '../card-config';
import type {
  VacuumSchedulerPlanStep,
  VacuumSchedulerRoom,
  VacuumSchedulerRunSource,
  VacuumSchedulerScheduleItem,
  VacuumSchedulerState,
  VacuumSchedulerSummary,
} from '../domain';
import {
  normalizeScheduleTime,
  scheduleTimePart,
} from '../vacuum-scheduler-card-view-helpers';
import type {
  SchedulerBackend,
  SchedulerBackendSeedState,
  VacuumSchedulerGlobalPatch,
} from './backends/scheduler-backend';

const DEFAULT_SCHEDULE_TIME = '10:00';
const DEFAULT_SCHEDULE_DAY = 'monday';

function createScheduleId(): string {
  return `schedule-${crypto.randomUUID()}`;
}

export interface SchedulerCardState {
  config: NormalizedVacuumSchedulerCardConfig;
  summaries: VacuumSchedulerSummary[];
  selectedSchedulerId: string | undefined;
  schedulerState: VacuumSchedulerState | undefined;
  loading: boolean;
  errorMessage: string | undefined;
  hasLoadedInitialState: boolean;
}

interface ScheduleApi {
  addSchedule: () => Promise<VacuumSchedulerState | undefined>;
  removeSchedule: (scheduleId: string) => Promise<VacuumSchedulerState | undefined>;
  toggleScheduleDay: (id: string, day: string) => Promise<VacuumSchedulerState | undefined>;
  updateScheduleEnabled: (
    id: string,
    value: boolean,
  ) => Promise<VacuumSchedulerState | undefined>;
  updateScheduleTimePart: (
    id: string,
    part: 'hour' | 'minute',
    value: string,
  ) => Promise<VacuumSchedulerState | undefined>;
  reorderSchedule: (
    draggedId: string,
    targetId: string,
  ) => Promise<VacuumSchedulerState | undefined>;
}

export interface SchedulerCardActions {
  selectScheduler: (schedulerId: string) => void;
  dismissError: () => void;
  updateGlobal: (config: VacuumSchedulerGlobalPatch) => Promise<VacuumSchedulerState | undefined>;
  updateMopAfterVacuumStrategy: (
    value: VacuumSchedulerState['mop_after_vacuum_strategy'],
  ) => Promise<VacuumSchedulerState | undefined>;
  updateRoom: (
    room: VacuumSchedulerRoom,
    patch: Partial<VacuumSchedulerRoom>,
  ) => Promise<VacuumSchedulerState | undefined>;
  updateRoomValue: <Field extends keyof VacuumSchedulerRoom>(
    room: VacuumSchedulerRoom,
    field: Field,
    value: VacuumSchedulerRoom[Field],
  ) => Promise<VacuumSchedulerState | undefined>;
  updateRoomOrder: (roomIds: string[]) => Promise<VacuumSchedulerState | undefined>;
  stepFrequencyDays: (
    room: VacuumSchedulerRoom,
    delta: number,
  ) => Promise<VacuumSchedulerState | undefined>;
  markRoomClean: (room: VacuumSchedulerRoom) => Promise<VacuumSchedulerState | undefined>;
  skipRoomToday: (room: VacuumSchedulerRoom) => Promise<VacuumSchedulerState | undefined>;
  dismissToday: () => Promise<VacuumSchedulerState | undefined>;
  cleanSelectedRooms: (roomIds: string[]) => Promise<VacuumSchedulerState | undefined>;
  cleanDue: () => Promise<VacuumSchedulerState | undefined>;
  previewPlan: (roomIds: string[]) => Promise<VacuumSchedulerPlanStep[]>;
  startPlan: (
    source: VacuumSchedulerRunSource,
    steps: VacuumSchedulerPlanStep[],
  ) => Promise<VacuumSchedulerState | undefined>;
  appendSteps: (steps: VacuumSchedulerPlanStep[]) => Promise<VacuumSchedulerState | undefined>;
  reorderPendingSteps: (stepIds: string[]) => Promise<VacuumSchedulerState | undefined>;
  removePendingStep: (stepId: string) => Promise<VacuumSchedulerState | undefined>;
  skipCurrentStep: (stepId: string) => Promise<VacuumSchedulerState | undefined>;
  markCurrentStepDone: (stepId: string) => Promise<VacuumSchedulerState | undefined>;
  pauseActiveRun: () => Promise<VacuumSchedulerState | undefined>;
  resumeActiveRun: () => Promise<VacuumSchedulerState | undefined>;
  cancelActiveRun: () => Promise<VacuumSchedulerState | undefined>;
  sendVacuumHome: () => Promise<VacuumSchedulerState | undefined>;
  schedule: ScheduleApi;
}

export interface VacuumSchedulerCardStore {
  getSnapshot: () => SchedulerCardState;
  subscribe: (listener: () => void) => () => void;
  dispose: () => void;
  actions: SchedulerCardActions;
}

const VacuumSchedulerCardStoreContext = createContext<VacuumSchedulerCardStore | undefined>(
  undefined,
);

function normalizeSchedulePatch(
  next: VacuumSchedulerScheduleItem[],
): VacuumSchedulerScheduleItem[] {
  return next.map((item) => ({ ...item, days: [...item.days] }));
}

export function createVacuumSchedulerCardStore(
  backend: SchedulerBackend,
): VacuumSchedulerCardStore {
  const listeners = new Set<() => void>();
  let backendUnsubscribe: (() => void) | null = null;
  let state: SchedulerCardState = {
    config: normalizeVacuumSchedulerCardConfig(undefined),
    summaries: [],
    selectedSchedulerId: undefined,
    schedulerState: undefined,
    loading: false,
    errorMessage: undefined,
    hasLoadedInitialState: false,
  };

  const emit = (): void => {
    listeners.forEach((listener) => {
      listener();
    });
  };

  const setState = (
    reducer: (current: SchedulerCardState) => Partial<SchedulerCardState>,
  ): void => {
    state = {
      ...state,
      ...reducer(state),
    };
    emit();
  };

  const applySeedState = (seed: SchedulerBackendSeedState): void => {
    state = {
      config: seed.config,
      summaries: [...seed.summaries],
      selectedSchedulerId: seed.selectedSchedulerId,
      schedulerState: seed.schedulerState,
      loading: seed.loading,
      errorMessage: seed.errorMessage,
      hasLoadedInitialState: seed.hasLoadedInitialState,
    };
  };

  const ensureBackendSubscribed = (): void => {
    if (backendUnsubscribe !== null) {
      return;
    }
    backendUnsubscribe = backend.subscribe((nextState) => {
      applySeedState(nextState);
      emit();
    });
  };

  const stopBackendSubscription = (): void => {
    if (backendUnsubscribe === null) {
      return;
    }
    backendUnsubscribe();
    backendUnsubscribe = null;
  };

  const selectedSchedulerId = (): string | undefined =>
    state.selectedSchedulerId ?? state.schedulerState?.scheduler_id;

  const performCanonicalMutation = async (
    mutation: (schedulerId: string) => Promise<VacuumSchedulerState>,
  ): Promise<VacuumSchedulerState | undefined> => {
    const schedulerId = selectedSchedulerId();
    if (!schedulerId) {
      setState(() => ({ errorMessage: 'No vacuum scheduler selected.' }));
      return undefined;
    }
    setState(() => ({ loading: true, errorMessage: undefined }));
    try {
      const schedulerState = await mutation(schedulerId);
      setState(() => ({ schedulerState, loading: false, errorMessage: undefined }));
      return schedulerState;
    } catch (error) {
      setState(() => ({
        loading: false,
        errorMessage: error instanceof Error ? error.message : String(error),
      }));
      return undefined;
    }
  };

  const updateGlobal = async (
    config: VacuumSchedulerGlobalPatch,
  ): Promise<VacuumSchedulerState | undefined> =>
    await performCanonicalMutation((schedulerId) => backend.updateGlobal(schedulerId, config));

  const updateMopAfterVacuumStrategy = async (
    value: VacuumSchedulerState['mop_after_vacuum_strategy'],
  ): Promise<VacuumSchedulerState | undefined> =>
    await updateGlobal({ mop_after_vacuum_strategy: value });

  const updateRoom = async (
    room: VacuumSchedulerRoom,
    patch: Partial<VacuumSchedulerRoom>,
  ): Promise<VacuumSchedulerState | undefined> =>
    await performCanonicalMutation((schedulerId) =>
      backend.updateRoom(schedulerId, room.id, patch),
    );

  const updateRoomValue = async <Field extends keyof VacuumSchedulerRoom>(
    room: VacuumSchedulerRoom,
    field: Field,
    value: VacuumSchedulerRoom[Field],
  ): Promise<VacuumSchedulerState | undefined> => {
    const patch: Partial<VacuumSchedulerRoom> = {};
    patch[field] = value;
    return await updateRoom(room, patch);
  };

  const updateRoomOrder = async (
    roomIds: string[],
  ): Promise<VacuumSchedulerState | undefined> => await updateGlobal({ room_order: roomIds });

  const stepFrequencyDays = async (
    room: VacuumSchedulerRoom,
    delta: number,
  ): Promise<VacuumSchedulerState | undefined> =>
    await updateRoom(room, { frequency_days: Math.max(1, room.frequency_days + delta) });

  const markRoomClean = async (
    room: VacuumSchedulerRoom,
  ): Promise<VacuumSchedulerState | undefined> =>
    await performCanonicalMutation((schedulerId) =>
      backend.markRoomClean(schedulerId, room.id),
    );

  const skipRoomToday = async (
    room: VacuumSchedulerRoom,
  ): Promise<VacuumSchedulerState | undefined> =>
    await performCanonicalMutation((schedulerId) =>
      backend.skipRoomToday(schedulerId, room.id),
    );

  const dismissToday = async (): Promise<VacuumSchedulerState | undefined> =>
    await performCanonicalMutation((schedulerId) => backend.dismissToday(schedulerId));

  const previewPlan = async (roomIds: string[]): Promise<VacuumSchedulerPlanStep[]> => {
    const schedulerId = selectedSchedulerId();
    if (!schedulerId) {
      setState(() => ({ errorMessage: 'No vacuum scheduler selected.' }));
      return [];
    }
    setState(() => ({ loading: true, errorMessage: undefined }));
    try {
      const steps = await backend.previewPlan(schedulerId, roomIds);
      setState(() => ({ loading: false }));
      return steps;
    } catch (error) {
      setState(() => ({
        loading: false,
        errorMessage: error instanceof Error ? error.message : String(error),
      }));
      return [];
    }
  };

  const startPlan = async (
    source: VacuumSchedulerRunSource,
    steps: VacuumSchedulerPlanStep[],
  ): Promise<VacuumSchedulerState | undefined> =>
    await performCanonicalMutation((schedulerId) =>
      backend.startPlan(schedulerId, source, steps),
    );

  const cleanSelectedRooms = async (
    roomIds: string[],
  ): Promise<VacuumSchedulerState | undefined> => {
    const steps = await previewPlan(roomIds);
    return steps.length === 0 ? undefined : await startPlan('custom', steps);
  };

  const cleanDue = async (): Promise<VacuumSchedulerState | undefined> => {
    const roomIds = state.schedulerState?.due_room_ids ?? [];
    const steps = await previewPlan(roomIds);
    return steps.length === 0 ? undefined : await startPlan('due', steps);
  };

  const appendSteps = async (
    steps: VacuumSchedulerPlanStep[],
  ): Promise<VacuumSchedulerState | undefined> => {
    const runId = state.schedulerState?.active_run?.run_id;
    if (!runId) {
      setState(() => ({ errorMessage: 'No cleaning run is active.' }));
      return undefined;
    }
    return await performCanonicalMutation((schedulerId) =>
      backend.appendSteps(schedulerId, runId, steps),
    );
  };

  const reorderPendingSteps = async (
    stepIds: string[],
  ): Promise<VacuumSchedulerState | undefined> => {
    const runId = state.schedulerState?.active_run?.run_id;
    if (!runId) {
      setState(() => ({ errorMessage: 'No cleaning run is active.' }));
      return undefined;
    }
    return await performCanonicalMutation((schedulerId) =>
      backend.reorderPendingSteps(schedulerId, runId, stepIds),
    );
  };

  const removePendingStep = async (
    stepId: string,
  ): Promise<VacuumSchedulerState | undefined> => {
    const runId = state.schedulerState?.active_run?.run_id;
    if (!runId) {
      setState(() => ({ errorMessage: 'No cleaning run is active.' }));
      return undefined;
    }
    return await performCanonicalMutation((schedulerId) =>
      backend.removePendingStep(schedulerId, runId, stepId),
    );
  };

  const skipCurrentStep = async (
    stepId: string,
  ): Promise<VacuumSchedulerState | undefined> => {
    const runId = state.schedulerState?.active_run?.run_id;
    if (!runId) {
      setState(() => ({ errorMessage: 'No cleaning run is active.' }));
      return undefined;
    }
    return await performCanonicalMutation((schedulerId) =>
      backend.skipCurrentStep(schedulerId, runId, stepId),
    );
  };

  const markCurrentStepDone = async (
    stepId: string,
  ): Promise<VacuumSchedulerState | undefined> => {
    const runId = state.schedulerState?.active_run?.run_id;
    if (!runId) {
      setState(() => ({ errorMessage: 'No cleaning run is active.' }));
      return undefined;
    }
    return await performCanonicalMutation((schedulerId) =>
      backend.markCurrentStepDone(schedulerId, runId, stepId),
    );
  };

  const pauseActiveRun = async (): Promise<VacuumSchedulerState | undefined> => {
    const runId = state.schedulerState?.active_run?.run_id;
    if (!runId) {
      setState(() => ({ errorMessage: 'No cleaning run is active.' }));
      return undefined;
    }
    return await performCanonicalMutation((schedulerId) =>
      backend.pauseActiveRun(schedulerId, runId),
    );
  };

  const resumeActiveRun = async (): Promise<VacuumSchedulerState | undefined> => {
    const runId = state.schedulerState?.active_run?.run_id;
    if (!runId) {
      setState(() => ({ errorMessage: 'No cleaning run is active.' }));
      return undefined;
    }
    return await performCanonicalMutation((schedulerId) =>
      backend.resumeActiveRun(schedulerId, runId),
    );
  };

  const cancelActiveRun = async (): Promise<VacuumSchedulerState | undefined> => {
    const runId = state.schedulerState?.active_run?.run_id;
    if (!runId) {
      setState(() => ({ errorMessage: 'No cleaning run is active.' }));
      return undefined;
    }
    return await performCanonicalMutation((schedulerId) =>
      backend.cancelActiveRun(schedulerId, runId),
    );
  };

  const sendVacuumHome = async (): Promise<VacuumSchedulerState | undefined> => {
    const runId = state.schedulerState?.active_run?.run_id;
    if (!runId) {
      setState(() => ({ errorMessage: 'No cleaning run is active.' }));
      return undefined;
    }
    return await performCanonicalMutation((schedulerId) =>
      backend.sendVacuumHome(schedulerId, runId),
    );
  };

  const saveSchedule = async (
    schedule: VacuumSchedulerScheduleItem[],
  ): Promise<VacuumSchedulerState | undefined> =>
    await updateGlobal({ schedule: normalizeSchedulePatch(schedule) });

  const addSchedule = async (): Promise<VacuumSchedulerState | undefined> =>
    await saveSchedule([
      ...normalizeSchedulePatch(state.schedulerState?.schedule ?? []),
      {
        id: createScheduleId(),
        enabled: true,
        days: [DEFAULT_SCHEDULE_DAY],
        time: DEFAULT_SCHEDULE_TIME,
      },
    ]);

  const removeSchedule = async (
    id: string,
  ): Promise<VacuumSchedulerState | undefined> =>
    await saveSchedule(
      normalizeSchedulePatch(state.schedulerState?.schedule ?? []).filter(
        (item) => item.id !== id,
      ),
    );

  const reorderSchedule = async (
    draggedId: string,
    targetId: string,
  ): Promise<VacuumSchedulerState | undefined> => {
    const schedule = normalizeSchedulePatch(state.schedulerState?.schedule ?? []);
    const oldIndex = schedule.findIndex((item) => item.id === draggedId);
    const newIndex = schedule.findIndex((item) => item.id === targetId);
    if (oldIndex === -1 || newIndex === -1 || oldIndex === newIndex) {
      return state.schedulerState;
    }
    const next = [...schedule];
    const removed = next.splice(oldIndex, 1)[0];
    if (!removed) {
      return state.schedulerState;
    }
    next.splice(newIndex, 0, removed);
    return await saveSchedule(next);
  };

  const toggleScheduleDay = async (
    id: string,
    day: string,
  ): Promise<VacuumSchedulerState | undefined> => {
    const next = normalizeSchedulePatch(state.schedulerState?.schedule ?? []).map((item) => {
      if (item.id !== id) {
        return item;
      }
      const days = new Set(item.days);
      if (days.has(day)) {
        days.delete(day);
      } else {
        days.add(day);
      }
      return { ...item, days: [...days] };
    });
    return await saveSchedule(next);
  };

  const updateScheduleEnabled = async (
    id: string,
    value: boolean,
  ): Promise<VacuumSchedulerState | undefined> =>
    await saveSchedule(
      normalizeSchedulePatch(state.schedulerState?.schedule ?? []).map((item) =>
        item.id === id ? { ...item, enabled: value } : item,
      ),
    );

  const updateScheduleTimePart = async (
    id: string,
    part: 'hour' | 'minute',
    value: string,
  ): Promise<VacuumSchedulerState | undefined> => {
    const next = normalizeSchedulePatch(state.schedulerState?.schedule ?? []).map((item) => {
      if (item.id !== id) {
        return item;
      }
      const [hour, minute] = normalizeScheduleTime(item.time).split(':');
      return {
        ...item,
        time:
          part === 'hour'
            ? `${scheduleTimePart(value, 'hour')}:${minute}`
            : `${hour}:${scheduleTimePart(value, 'minute')}`,
      };
    });
    return await saveSchedule(next);
  };

  const actions: SchedulerCardActions = {
    selectScheduler: (schedulerId) => setState(() => ({ selectedSchedulerId: schedulerId })),
    dismissError: () => setState(() => ({ errorMessage: undefined })),
    updateGlobal,
    updateMopAfterVacuumStrategy,
    updateRoom,
    updateRoomValue,
    updateRoomOrder,
    stepFrequencyDays,
    markRoomClean,
    skipRoomToday,
    dismissToday,
    cleanSelectedRooms,
    cleanDue,
    previewPlan,
    startPlan,
    appendSteps,
    reorderPendingSteps,
    removePendingStep,
    skipCurrentStep,
    markCurrentStepDone,
    pauseActiveRun,
    resumeActiveRun,
    cancelActiveRun,
    sendVacuumHome,
    schedule: {
      addSchedule,
      removeSchedule,
      reorderSchedule,
      toggleScheduleDay,
      updateScheduleEnabled,
      updateScheduleTimePart,
    },
  };

  try {
    applySeedState(backend.getState());
    emit();
  } catch (error) {
    setState(() => ({
      loading: false,
      hasLoadedInitialState: true,
      errorMessage: error instanceof Error ? error.message : String(error),
    }));
  }

  return {
    getSnapshot: () => state,
    subscribe: (listener: () => void) => {
      listeners.add(listener);
      if (listeners.size === 1) {
        ensureBackendSubscribed();
      }
      return () => {
        listeners.delete(listener);
        if (listeners.size === 0) {
          stopBackendSubscription();
        }
      };
    },
    dispose: () => {
      stopBackendSubscription();
      listeners.clear();
    },
    actions,
  };
}

export function VacuumSchedulerCardStoreProvider({
  store,
  children,
}: {
  store: VacuumSchedulerCardStore;
  children?: ReactNode;
}) {
  return (
    <VacuumSchedulerCardStoreContext.Provider value={store}>
      {children}
    </VacuumSchedulerCardStoreContext.Provider>
  );
}

export function useVacuumSchedulerCardStore() {
  const context = useContext(VacuumSchedulerCardStoreContext);
  if (!context) {
    throw new Error(
      'useVacuumSchedulerCardStore must be used within VacuumSchedulerCardStoreProvider',
    );
  }
  return context;
}

export function useVacuumSchedulerCardStoreSelector<T>(
  selector: (state: SchedulerCardState) => T,
  isEqual?: (a: T, b: T) => boolean,
): T {
  const context = useVacuumSchedulerCardStore();
  return useSyncExternalStoreWithSelector(
    context.subscribe,
    context.getSnapshot,
    undefined,
    selector,
    isEqual,
  );
}
