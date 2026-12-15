import { defineCustomElement, registerCustomCard } from './runtime';
import { CARD_TAG_NAME } from './card-config';

import { VacuumSchedulerCard, vacuumSchedulerCardDefinition } from './vacuum-scheduler-card';

defineCustomElement(CARD_TAG_NAME, VacuumSchedulerCard);
registerCustomCard(vacuumSchedulerCardDefinition);

export { CARD_TAG_NAME, CARD_TYPE } from './card-config';
