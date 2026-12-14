export type VacuumSchedulerCleaningMode = 'vacuum' | 'mop' | 'vacuum_mop' | 'mop_after_vacuum';

export type VacuumSchedulerStepKind = 'vacuum' | 'mop';

export type VacuumSchedulerMopPassCount = 1 | 2;

export type VacuumSchedulerRunSource = 'scheduled' | 'due' | 'custom';

export type VacuumSchedulerRunStatus =
  | 'running'
  | 'pause_requested'
  | 'paused'
  | 'resume_requested'
  | 'home_requested'
  | 'paused_at_home'
  | 'waiting_for_charge'
  | 'cancel_requested';

export type VacuumSchedulerRunStepStatus =
  | 'pending'
  | 'running'
  | 'done'
  | 'skipped'
  | 'cancelled'
  | 'failed';

export interface VacuumSchedulerRoom {
  cleaning_mode: VacuumSchedulerCleaningMode;
  due: boolean;
  enabled: boolean;
  frequency_days: number;
  id: string;
  last_cleaned: string | null;
  mop_passes: VacuumSchedulerMopPassCount;
  name: string;
  next_clean: string;
  repeats: number;
  skipped_date?: string | null;
  segment_id: number;
  suction_level: number;
  water_volume: number;
}

export interface VacuumSchedulerScheduleItem {
  days: string[];
  enabled: boolean;
  id: string;
  time: string;
}

export interface VacuumSchedulerVacuumPlanStep {
  room_id: string;
  kind: 'vacuum';
  iterations: number;
  suction_level: number;
}

export interface VacuumSchedulerMopPlanStep {
  room_id: string;
  kind: 'mop';
  water_volume: number;
}

export type VacuumSchedulerPlanStep = VacuumSchedulerVacuumPlanStep | VacuumSchedulerMopPlanStep;

interface VacuumSchedulerRunStepBase {
  step_id: string;
  room_id: string;
  room_name: string;
  segment_id: number;
  status: VacuumSchedulerRunStepStatus;
  started_at?: string | null;
  finished_at?: string | null;
}

export interface VacuumSchedulerVacuumRunStep extends VacuumSchedulerRunStepBase {
  kind: 'vacuum';
  iterations: number;
  suction_level: number;
}

export interface VacuumSchedulerMopRunStep extends VacuumSchedulerRunStepBase {
  kind: 'mop';
  water_volume: number;
}

export type VacuumSchedulerRunStep = VacuumSchedulerVacuumRunStep | VacuumSchedulerMopRunStep;

export interface VacuumSchedulerActiveRun {
  run_id: string;
  source: VacuumSchedulerRunSource;
  started_at: string;
  status: VacuumSchedulerRunStatus;
  current_step_id: string | null;
  steps: VacuumSchedulerRunStep[];
}

export interface VacuumSchedulerVacuumStatus {
  battery_level?: string;
  dock_status?: string;
  error?: string;
  fan?: string;
  mode?: string;
  mop_attachment?: string;
  state?: string;
  status_flag?: string;
  water?: string;
}

export interface VacuumSchedulerSummary {
  entity_id?: string;
  scheduler_id: string;
  title: string;
  vacuum_entity: string;
}

export interface CleaningFavorite {
  name: string;
  steps: VacuumSchedulerPlanStep[];
}

export interface VacuumSchedulerState {
  favorites?: CleaningFavorite[];
  active_run: VacuumSchedulerActiveRun | null;
  dismissed_today?: boolean;
  scheduler_id?: string;
  scheduler_name?: string;
  due_room_ids: string[];
  enabled: boolean;
  last_error?: string | null;
  last_skip_reason?: string | null;
  mop_after_vacuum_strategy: 'per_room' | 'after_all';
  next_scheduled?: string | null;
  room_order: string[];
  rooms: VacuumSchedulerRoom[];
  schedule: VacuumSchedulerScheduleItem[];
  vacuum_entity: string;
  vacuum_status?: VacuumSchedulerVacuumStatus;
}
