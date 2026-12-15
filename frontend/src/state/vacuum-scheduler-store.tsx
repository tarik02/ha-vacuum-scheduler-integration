import { createContext, useContext, type ReactNode } from 'react';
import { useSyncExternalStoreWithSelector } from 'use-sync-external-store/with-selector';
import type {
  CleaningFavorite,
  FavoriteDraft,
  VacuumSchedulerPlanStep,
  VacuumSchedulerRoom,
  VacuumSchedulerRunSource,
  VacuumSchedulerScheduleItem,
  VacuumSchedulerState,
} from '../domain';
import { errorCode } from '../ha-client';
import type {
  HomeAssistantSchedulerBackend,
  SchedulerSnapshot,
} from './backends/home-assistant-scheduler-backend';
type VacuumSchedulerGlobalPatch = Partial<
  Pick<VacuumSchedulerState, 'enabled' | 'mop_after_vacuum_strategy' | 'room_order' | 'schedule'>
>;

type Weekday = VacuumSchedulerScheduleItem['days'][number];
const DEFAULT_SCHEDULE_TIME = '10:00';
const DEFAULT_SCHEDULE_DAY = 'monday';

function createScheduleId(): string {
  return `schedule-${crypto.getRandomValues(new Uint32Array(2)).join('-')}`;
}

export interface SchedulerCardState extends SchedulerSnapshot {
  loading: boolean;
  errorMessage?: string;
}

interface ScheduleApi {
  addSchedule: () => Promise<VacuumSchedulerState | undefined>;
  removeSchedule: (scheduleId: string) => Promise<VacuumSchedulerState | undefined>;
  toggleScheduleDay: (id: string, day: Weekday) => Promise<VacuumSchedulerState | undefined>;
  updateScheduleEnabled: (id: string, value: boolean) => Promise<VacuumSchedulerState | undefined>;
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
  saveFavorite: (draft: FavoriteDraft) => Promise<VacuumSchedulerState | undefined>;
  deleteFavorite: (favorite: CleaningFavorite) => Promise<VacuumSchedulerState | undefined>;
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
  markRoomClean: (room: VacuumSchedulerRoom) => Promise<VacuumSchedulerState | undefined>;
  dismissToday: () => Promise<VacuumSchedulerState | undefined>;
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
  backend: HomeAssistantSchedulerBackend,
): VacuumSchedulerCardStore {
  const listeners = new Set<() => void>();
  let state: SchedulerCardState = { ...backend.getState(), loading: false };
  let generation = 0;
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

  const stop = backend.subscribe((next) => {
    if (state.schedulerState?.scheduler_id !== next.schedulerState?.scheduler_id) {
      generation++;
      state = { ...next, loading: false };
    } else {
      state = { ...state, ...next };
    }
    emit();
  });

  async function perform<T>(operation: (id: string) => Promise<T>): Promise<T | undefined> {
    const id = state.schedulerState?.scheduler_id;
    if (!id || state.loading) return undefined;
    const current = generation;
    setState(() => ({ loading: true, errorMessage: undefined }));
    try {
      const result = await operation(id);
      if (generation !== current) return undefined;
      setState(() => ({ loading: false }));
      return result;
    } catch (error) {
      if (generation === current)
        setState(() => ({ loading: false, errorMessage: errorCode(error) }));
      return undefined;
    }
  }

  const command = async (name: string, data: Record<string, unknown> = {}) => {
    const snapshot = state.schedulerState;
    const result = await perform((id) => backend.execute(id, name, data));
    if (result && state.schedulerState === snapshot) setState(() => ({ schedulerState: result }));
    return result;
  };
  const updateGlobal = (config: VacuumSchedulerGlobalPatch) => command('update_global', { config });

  const updateMopAfterVacuumStrategy = async (
    value: VacuumSchedulerState['mop_after_vacuum_strategy'],
  ): Promise<VacuumSchedulerState | undefined> =>
    await updateGlobal({ mop_after_vacuum_strategy: value });

  const updateRoom = (room: VacuumSchedulerRoom, config: Partial<VacuumSchedulerRoom>) =>
    command('update_room', { room_id: room.id, config });

  const updateRoomValue = async <Field extends keyof VacuumSchedulerRoom>(
    room: VacuumSchedulerRoom,
    field: Field,
    value: VacuumSchedulerRoom[Field],
  ): Promise<VacuumSchedulerState | undefined> => {
    const patch: Partial<VacuumSchedulerRoom> = {};
    patch[field] = value;
    return await updateRoom(room, patch);
  };

  const updateRoomOrder = async (roomIds: string[]): Promise<VacuumSchedulerState | undefined> =>
    await updateGlobal({ room_order: roomIds });

  const runCommand = (name: string, data: Record<string, unknown> = {}) => {
    const run = state.schedulerState?.active_run;
    if (!run) return Promise.resolve(undefined);
    return command(name, { run_id: run.run_id, ...data });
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

  const removeSchedule = async (id: string): Promise<VacuumSchedulerState | undefined> =>
    await saveSchedule(
      normalizeSchedulePatch(state.schedulerState?.schedule ?? []).filter((item) => item.id !== id),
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
    day: Weekday,
  ): Promise<VacuumSchedulerState | undefined> => {
    const next = normalizeSchedulePatch(state.schedulerState?.schedule ?? []).map((item) => {
      if (item.id !== id) {
        return item;
      }
      const days = new Set(item.days);
      if (days.has(day)) {
        if (days.size === 1) return item;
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
      if (!/^\d{1,2}$/.test(value)) return item;
      const [hour, minute] = item.time.split(':');
      const partValue = String(Math.min(part === 'hour' ? 23 : 59, Number(value))).padStart(2, '0');
      return {
        ...item,
        time: part === 'hour' ? `${partValue}:${minute}` : `${hour}:${partValue}`,
      };
    });
    return await saveSchedule(next);
  };

  const actions: SchedulerCardActions = {
    saveFavorite: (favorite) => command('save_favorite', { favorite }),
    deleteFavorite: ({ id, revision }) =>
      command('delete_favorite', { reference: { id, revision } }),
    dismissError: () => setState(() => ({ errorMessage: undefined })),
    updateGlobal,
    updateMopAfterVacuumStrategy,
    updateRoom,
    updateRoomValue,
    updateRoomOrder,
    markRoomClean: (room) => command('mark_room_clean', { room_ids: [room.id] }),
    dismissToday: () => command('dismiss_today'),
    previewPlan: async (roomIds) => (await perform((id) => backend.previewPlan(id, roomIds))) ?? [],
    startPlan: (source, steps) => command('start_plan', { source, steps }),
    appendSteps: (steps) => runCommand('append_steps', { steps }),
    reorderPendingSteps: (step_ids) => runCommand('reorder_pending_steps', { step_ids }),
    removePendingStep: (step_id) => runCommand('remove_pending_step', { step_id }),
    skipCurrentStep: (step_id) => runCommand('skip_current_step', { step_id }),
    markCurrentStepDone: (step_id) => runCommand('mark_current_step_done', { step_id }),
    pauseActiveRun: () => runCommand('pause_run'),
    resumeActiveRun: () => runCommand('resume_run'),
    cancelActiveRun: () => runCommand('cancel_run'),
    sendVacuumHome: () => runCommand('send_home'),
    schedule: {
      addSchedule,
      removeSchedule,
      reorderSchedule,
      toggleScheduleDay,
      updateScheduleEnabled,
      updateScheduleTimePart,
    },
  };

  return {
    getSnapshot: () => state,
    subscribe: (listener) => {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    dispose: () => {
      generation++;
      stop();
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
