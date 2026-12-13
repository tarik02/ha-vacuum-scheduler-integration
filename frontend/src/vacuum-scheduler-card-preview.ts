import type { VacuumSchedulerState } from './domain';

export interface VacuumSchedulerCardPreviewState {
  debugMessage?: string;
  scheduler_id?: string;
  errorMessage?: string;
  expandedRoomIds?: string[];
  loading?: boolean;
  selectedRoomIds?: string[];
  state?: VacuumSchedulerState;
}
