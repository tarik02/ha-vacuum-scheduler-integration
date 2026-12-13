import { defineCustomElement, registerCustomCard } from './runtime';
import { CARD_TAG_NAME } from './card-config';

import {
  VacuumSchedulerCard,
  vacuumSchedulerCardDefinition,
} from './vacuum-scheduler-card';

defineCustomElement(CARD_TAG_NAME, VacuumSchedulerCard);
registerCustomCard(vacuumSchedulerCardDefinition);

export {
  CARD_TAG_NAME,
  CARD_TYPE,
  DEFAULT_FEATURE_LAYOUT,
  assertVacuumSchedulerCardConfig,
  normalizeVacuumSchedulerCardConfig,
} from './card-config';
export { fetchSchedulerState, fetchSchedulerList, sendSchedulerCommand } from './ha-client';
export { VacuumSchedulerCard } from './vacuum-scheduler-card';
export type {
  NormalizedVacuumSchedulerCardConfig,
  VacuumSchedulerCardConfig,
  VacuumSchedulerCardFeatureId,
  VacuumSchedulerCardFeatureItem,
  VacuumSchedulerCardFeatureLayout,
} from './card-config';
export type { HomeAssistantWithConnection } from './ha-client';
export type {
  VacuumSchedulerActiveRun,
  VacuumSchedulerCleaningMode,
  VacuumSchedulerMopPassCount,
  VacuumSchedulerPlanStep,
  VacuumSchedulerRoom,
  VacuumSchedulerRunSource,
  VacuumSchedulerRunStatus,
  VacuumSchedulerRunStep,
  VacuumSchedulerRunStepStatus,
  VacuumSchedulerScheduleItem,
  VacuumSchedulerStepKind,
  VacuumSchedulerSummary,
  VacuumSchedulerState,
  VacuumSchedulerVacuumStatus,
} from './domain';
