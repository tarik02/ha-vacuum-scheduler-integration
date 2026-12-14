import type { NormalizedVacuumSchedulerCardConfig } from '../../card-config';
import type {
  CleaningFavorite,
  VacuumSchedulerPlanStep,
  VacuumSchedulerRoom,
  VacuumSchedulerRunSource,
  VacuumSchedulerState,
  VacuumSchedulerSummary,
} from '../../domain';

export type VacuumSchedulerGlobalPatch = Partial<
  Pick<VacuumSchedulerState, 'enabled' | 'mop_after_vacuum_strategy' | 'room_order' | 'schedule'>
> & {
  save_favorite?: CleaningFavorite & { previous?: CleaningFavorite };
  delete_favorite?: string;
};

export interface SchedulerBackendSeedState {
  config: NormalizedVacuumSchedulerCardConfig;
  summaries: VacuumSchedulerSummary[];
  selectedSchedulerId: string | undefined;
  schedulerState: VacuumSchedulerState | undefined;
  loading: boolean;
  errorMessage: string | undefined;
  hasLoadedInitialState: boolean;
}

export interface SchedulerBackend {
  getState: () => SchedulerBackendSeedState;
  subscribe: (listener: (state: SchedulerBackendSeedState) => void) => () => void;
  updateGlobal: (
    schedulerId: string,
    config: VacuumSchedulerGlobalPatch,
  ) => Promise<VacuumSchedulerState>;
  updateRoom: (
    schedulerId: string,
    roomId: string,
    patch: Partial<VacuumSchedulerRoom>,
  ) => Promise<VacuumSchedulerState>;
  markRoomClean: (schedulerId: string, roomId: string) => Promise<VacuumSchedulerState>;
  skipRoomToday: (schedulerId: string, roomId: string) => Promise<VacuumSchedulerState>;
  dismissToday: (schedulerId: string) => Promise<VacuumSchedulerState>;
  previewPlan: (schedulerId: string, roomIds: string[]) => Promise<VacuumSchedulerPlanStep[]>;
  startPlan: (
    schedulerId: string,
    source: VacuumSchedulerRunSource,
    steps: VacuumSchedulerPlanStep[],
  ) => Promise<VacuumSchedulerState>;
  appendSteps: (
    schedulerId: string,
    runId: string,
    steps: VacuumSchedulerPlanStep[],
  ) => Promise<VacuumSchedulerState>;
  reorderPendingSteps: (
    schedulerId: string,
    runId: string,
    stepIds: string[],
  ) => Promise<VacuumSchedulerState>;
  removePendingStep: (
    schedulerId: string,
    runId: string,
    stepId: string,
  ) => Promise<VacuumSchedulerState>;
  skipCurrentStep: (
    schedulerId: string,
    runId: string,
    stepId: string,
  ) => Promise<VacuumSchedulerState>;
  markCurrentStepDone: (
    schedulerId: string,
    runId: string,
    stepId: string,
  ) => Promise<VacuumSchedulerState>;
  pauseActiveRun: (schedulerId: string, runId: string) => Promise<VacuumSchedulerState>;
  resumeActiveRun: (schedulerId: string, runId: string) => Promise<VacuumSchedulerState>;
  cancelActiveRun: (schedulerId: string, runId: string) => Promise<VacuumSchedulerState>;
  sendVacuumHome: (schedulerId: string, runId: string) => Promise<VacuumSchedulerState>;
}
