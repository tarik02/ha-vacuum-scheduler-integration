import type { LovelaceCardConfig } from 'custom-card-helpers';
import { assertObject } from './runtime';

export const CARD_TYPE = 'custom:vacuum-scheduler-card';
export const CARD_TAG_NAME = 'vacuum-scheduler-card';

export interface VacuumSchedulerCardConfig extends LovelaceCardConfig {
  title?: string;
  type: typeof CARD_TYPE;
  feature_layout?: VacuumSchedulerCardFeatureLayout;
  selected_scheduler_id?: string;
}

export type VacuumSchedulerCardFeatureId =
  | 'vacuum-status'
  | 'active-run'
  | 'issues'
  | 'mop-strategy'
  | 'schedule'
  | 'rooms';

export interface VacuumSchedulerCardFeatureItem {
  id: VacuumSchedulerCardFeatureId;
  visible: boolean;
}

export type VacuumSchedulerCardFeatureLayout = VacuumSchedulerCardFeatureItem[];

export const DEFAULT_FEATURE_LAYOUT: VacuumSchedulerCardFeatureLayout = [
  { id: 'vacuum-status', visible: true },
  { id: 'issues', visible: true },
  { id: 'active-run', visible: true },
  { id: 'mop-strategy', visible: true },
  { id: 'schedule', visible: true },
  { id: 'rooms', visible: true },
];

const FEATURE_LAYOUT_BY_ID = new Map<VacuumSchedulerCardFeatureId, VacuumSchedulerCardFeatureItem>(
  DEFAULT_FEATURE_LAYOUT.map((feature) => [feature.id, feature]),
);

export const FEATURE_LABELS: Record<VacuumSchedulerCardFeatureId, string> = {
  'active-run': 'Active run',
  issues: 'Issues',
  'mop-strategy': 'Mop strategy',
  rooms: 'Rooms',
  schedule: 'Schedule',
  'vacuum-status': 'Vacuum status',
};

export interface NormalizedVacuumSchedulerCardConfig extends VacuumSchedulerCardConfig {
  feature_layout: VacuumSchedulerCardFeatureLayout;
}

export function normalizeFeatureLayout(value: unknown): VacuumSchedulerCardFeatureLayout {
  const next: VacuumSchedulerCardFeatureLayout = [];
  const usedIds = new Set<VacuumSchedulerCardFeatureId>();
  const validInput = Array.isArray(value) ? value : [];

  for (const item of validInput) {
    if (!item || typeof item !== 'object') {
      continue;
    }

    const candidate = item as { id?: unknown; visible?: unknown };
    const id =
      typeof candidate.id === 'string' ? (candidate.id as VacuumSchedulerCardFeatureId) : undefined;
    const isValidId = id !== undefined && FEATURE_LAYOUT_BY_ID.has(id);
    if (!isValidId || usedIds.has(id as VacuumSchedulerCardFeatureId)) {
      continue;
    }

    const visible =
      typeof candidate.visible === 'boolean'
        ? candidate.visible
        : (FEATURE_LAYOUT_BY_ID.get(id as VacuumSchedulerCardFeatureId)?.visible ?? true);
    next.push({ id: id as VacuumSchedulerCardFeatureId, visible });
    usedIds.add(id as VacuumSchedulerCardFeatureId);
  }

  for (const feature of DEFAULT_FEATURE_LAYOUT) {
    if (!usedIds.has(feature.id)) {
      next.push({ ...feature });
    }
  }

  return next;
}

export function normalizeVacuumSchedulerCardConfig(
  config: Readonly<VacuumSchedulerCardConfig> | undefined,
): NormalizedVacuumSchedulerCardConfig {
  const selectedSchedulerId =
    typeof config?.selected_scheduler_id === 'string'
      ? config.selected_scheduler_id.trim()
      : undefined;
  return {
    type: CARD_TYPE,
    ...(config ?? {}),
    feature_layout: normalizeFeatureLayout(config?.feature_layout),
    selected_scheduler_id:
      selectedSchedulerId && selectedSchedulerId.length > 0 ? selectedSchedulerId : undefined,
  };
}

export function assertVacuumSchedulerCardConfig(
  config: unknown,
): asserts config is VacuumSchedulerCardConfig {
  assertObject(config);

  if (config.type !== CARD_TYPE) {
    throw new Error(`Card type must be "${CARD_TYPE}".`);
  }

  if (
    config.title !== undefined &&
    (typeof config.title !== 'string' || config.title.trim().length === 0)
  ) {
    throw new Error('title must be a non-empty string.');
  }

  if (
    config.selected_scheduler_id !== undefined &&
    (typeof config.selected_scheduler_id !== 'string' ||
      config.selected_scheduler_id.trim().length === 0)
  ) {
    throw new Error('selected_scheduler_id must be a non-empty string.');
  }
}
