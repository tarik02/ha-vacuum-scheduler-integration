import type { LovelaceCardConfig } from 'custom-card-helpers';
import * as v from 'valibot';

export const CARD_TYPE = 'custom:vacuum-scheduler-card';
export const CARD_TAG_NAME = 'vacuum-scheduler-card';

export interface VacuumSchedulerCardConfig extends LovelaceCardConfig {
  title?: string;
  type: typeof CARD_TYPE;
  selected_scheduler_id?: string;
}

export type NormalizedVacuumSchedulerCardConfig = VacuumSchedulerCardConfig;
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

    selected_scheduler_id:
      selectedSchedulerId && selectedSchedulerId.length > 0 ? selectedSchedulerId : undefined,
  };
}

const nonBlank = (field: string) => {
  const message = field + ' must be a non-empty string.';
  return v.optional(v.pipe(v.string(message), v.regex(/\S/, message)));
};
const cardConfig = v.object(
  {
    type: v.literal(CARD_TYPE, `Card type must be "${CARD_TYPE}".`),
    title: nonBlank('title'),
    selected_scheduler_id: nonBlank('selected_scheduler_id'),
  },
  'Configuration should be an object.',
);

export function assertVacuumSchedulerCardConfig(
  config: unknown,
): asserts config is VacuumSchedulerCardConfig {
  v.parse(cardConfig, config);
}
