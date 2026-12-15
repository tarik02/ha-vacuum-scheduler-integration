import * as v from 'valibot';

const id = v.pipe(v.string(), v.nonEmpty());
const integer = (min: number, max: number) =>
  v.pipe(v.number(), v.integer(), v.minValue(min), v.maxValue(max));
const mode = v.picklist(['vacuum', 'mop', 'vacuum_mop', 'mop_after_vacuum']);
const passes = v.union([v.literal(1), v.literal(2)]);
const source = v.picklist(['scheduled', 'due', 'custom']);
const status = v.picklist([
  'running',
  'pause_requested',
  'paused',
  'resume_requested',
  'home_requested',
  'paused_at_home',
  'waiting_for_charge',
]);
const stepStatus = v.picklist(['pending', 'running', 'done', 'skipped', 'cancelled', 'failed']);
const room = v.object({
  cleaning_mode: mode,
  due: v.boolean(),
  enabled: v.boolean(),
  frequency_days: v.number(),
  id,
  last_cleaned: v.nullable(v.string()),
  mop_passes: passes,
  name: v.string(),
  next_clean: v.string(),
  repeats: integer(1, 4),
  skipped_date: v.nullish(v.string()),
  segment_id: v.number(),
  suction_level: integer(0, 3),
  water_volume: integer(1, 5),
});
const scheduleItem = v.object({
  days: v.pipe(
    v.array(
      v.picklist(['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday']),
    ),
    v.nonEmpty(),
  ),
  enabled: v.boolean(),
  id,
  time: v.pipe(v.string(), v.regex(/^(?:[01]\d|2[0-3]):[0-5]\d$/)),
});
const vacuum = {
  room_id: id,
  kind: v.literal('vacuum'),
  iterations: integer(1, 4),
  suction_level: integer(0, 3),
};
const mop = { room_id: id, kind: v.literal('mop'), water_volume: integer(1, 5) };
export const planStep = v.variant('kind', [v.object(vacuum), v.object(mop)]);
const progress = {
  step_id: id,
  room_name: v.string(),
  segment_id: v.number(),
  status: stepStatus,
  started_at: v.nullish(v.string()),
  finished_at: v.nullish(v.string()),
};
const runStep = v.variant('kind', [
  v.object({ ...vacuum, ...progress }),
  v.object({ ...mop, ...progress }),
]);
const run = v.object({
  run_id: id,
  source,
  started_at: v.string(),
  status,
  current_step_id: v.nullable(id),
  steps: v.array(runStep),
  available_actions: v.array(v.picklist(['pause', 'resume', 'home', 'cancel'])),
});
const text = v.optional(v.string());
const vacuumStatus = v.object({
  battery_level: text,
  dock_status: text,
  error: text,
  fan: text,
  mode: text,
  mop_attachment: text,
  state: text,
  status_flag: text,
  water: text,
});
const favorite = v.object({ id, revision: v.number(), name: id, steps: v.array(planStep) });
export const schedulerSchema = v.object({
  favorites: v.optional(v.array(favorite)),
  active_run: v.nullable(run),
  dismissed_today: v.optional(v.boolean()),
  scheduler_id: id,
  scheduler_name: text,
  due_room_ids: v.array(id),
  enabled: v.boolean(),
  last_error: v.nullish(v.string()),
  last_skip_reason: v.nullish(v.string()),
  mop_after_vacuum_strategy: v.picklist(['per_room', 'after_all']),
  next_scheduled: v.nullish(
    v.pipe(
      v.string(),
      v.check((value) => Number.isFinite(Date.parse(value))),
    ),
  ),
  room_order: v.array(id),
  rooms: v.array(room),
  schedule: v.array(scheduleItem),
  vacuum_entity: id,
  vacuum_status: v.optional(vacuumStatus),
});
export type VacuumSchedulerCleaningMode = v.InferOutput<typeof mode>;
export type VacuumSchedulerMopPassCount = v.InferOutput<typeof passes>;
export type VacuumSchedulerRunSource = v.InferOutput<typeof source>;
export type VacuumSchedulerRunStatus = v.InferOutput<typeof status>;
export type VacuumSchedulerRunStepStatus = v.InferOutput<typeof stepStatus>;
export type VacuumSchedulerRoom = v.InferOutput<typeof room>;
export type VacuumSchedulerScheduleItem = v.InferOutput<typeof scheduleItem>;
export type VacuumSchedulerPlanStep = v.InferOutput<typeof planStep>;
export type VacuumSchedulerRunStep = v.InferOutput<typeof runStep>;
export type VacuumSchedulerActiveRun = v.InferOutput<typeof run>;
export type VacuumSchedulerVacuumStatus = v.InferOutput<typeof vacuumStatus>;
export type CleaningFavorite = v.InferOutput<typeof favorite>;
export type FavoriteReference = Pick<CleaningFavorite, 'id' | 'revision'>;
export type FavoriteDraft = Pick<CleaningFavorite, 'name' | 'steps'> & {
  previous?: FavoriteReference;
};
export type VacuumSchedulerState = v.InferOutput<typeof schedulerSchema>;
