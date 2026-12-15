import { Language, cardLanguage } from './i18n';
import { createRoot } from 'preact/compat/client';
import { createHomeAssistantCardElement, type HomeAssistantGridOptions } from './runtime';
import cardStyles from './styles.css?inline';
import { HomeAssistantSchedulerBackend } from './state/backends/home-assistant-scheduler-backend';
import {
  createVacuumSchedulerCardStore,
  type VacuumSchedulerCardStore,
  VacuumSchedulerCardStoreProvider,
} from './state/vacuum-scheduler-store';
import {
  CARD_TAG_NAME,
  CARD_TYPE,
  assertVacuumSchedulerCardConfig,
  type NormalizedVacuumSchedulerCardConfig,
  type VacuumSchedulerCardConfig,
  normalizeVacuumSchedulerCardConfig,
} from './card-config';
import type { HomeAssistantWithConnection } from './ha-client';
import {
  VACUUM_SCHEDULER_CARD_EDITOR_TAG_NAME,
  VacuumSchedulerCardEditorElement,
} from './vacuum-scheduler-card-editor';

import VacuumSchedulerCardContent from './sections/VacuumSchedulerCardContent';

type Root = ReturnType<typeof createRoot>;

interface CardRuntimeState {
  root?: Root;
  backend?: HomeAssistantSchedulerBackend;
  config?: NormalizedVacuumSchedulerCardConfig;
  store?: VacuumSchedulerCardStore;
}

const cardRuntimeStates = new WeakMap<HTMLElement, CardRuntimeState>();

const BaseVacuumSchedulerCard = createHomeAssistantCardElement<VacuumSchedulerCardConfig>({
  assertConfig: assertVacuumSchedulerCardConfig,
  styles: cardStyles,
  styleId: 'vacuum-scheduler-card',
  disconnected: (element) => {
    const runtime = cardRuntimeStates.get(element);
    runtime?.root?.unmount();
    runtime?.store?.dispose();
    cardRuntimeStates.delete(element);
  },
  render: (element, props) => {
    const config = normalizeVacuumSchedulerCardConfig(props.config);
    const hass = (props.hass as HomeAssistantWithConnection | undefined) ?? {};
    let runtime = cardRuntimeStates.get(element);
    if (!runtime) {
      runtime = {};
      cardRuntimeStates.set(element, runtime);
    }
    if (
      !runtime.backend ||
      !runtime.store ||
      config.selected_scheduler_id !== runtime.config?.selected_scheduler_id
    ) {
      runtime.store?.dispose();
      runtime.backend = new HomeAssistantSchedulerBackend(hass, config);
      runtime.store = createVacuumSchedulerCardStore(runtime.backend);
    } else {
      runtime.backend.updateHass(hass);
    }
    runtime.config = config;
    let container = element.querySelector(':scope > div') as HTMLElement | null;
    if (!container) {
      container = document.createElement('div');
      element.appendChild(container);
    }

    if (!runtime.root) {
      runtime.root = createRoot(container);
    }

    runtime.root.render(
      <Language.Provider
        value={cardLanguage(props.hass as HomeAssistantWithConnection | undefined)}
      >
        <ha-card data-layout-id="card-shell">
          <VacuumSchedulerCardStoreProvider store={runtime.store}>
            <VacuumSchedulerCardContent key={config.selected_scheduler_id} config={config} />
          </VacuumSchedulerCardStoreProvider>
        </ha-card>
      </Language.Provider>,
    );
  },
});

export class VacuumSchedulerCard extends BaseVacuumSchedulerCard {
  static getConfigElement(): HTMLElement {
    if (!customElements.get(VACUUM_SCHEDULER_CARD_EDITOR_TAG_NAME)) {
      customElements.define(
        VACUUM_SCHEDULER_CARD_EDITOR_TAG_NAME,
        VacuumSchedulerCardEditorElement,
      );
    }
    return document.createElement(VACUUM_SCHEDULER_CARD_EDITOR_TAG_NAME);
  }

  static getStubConfig(): VacuumSchedulerCardConfig {
    return {
      type: CARD_TYPE,
    };
  }

  getCardSize(): number {
    return 8;
  }

  getGridOptions(): HomeAssistantGridOptions {
    return {
      columns: 12,
      min_columns: 6,
    };
  }
}

export const vacuumSchedulerCardDefinition = {
  description: 'Vacuum Scheduler room cadence and Valetudo run control card.',
  documentationURL: 'https://github.com/tarik02/ha-vacuum-scheduler-integration',
  name: 'Vacuum Scheduler Card',
  type: CARD_TAG_NAME,
};
