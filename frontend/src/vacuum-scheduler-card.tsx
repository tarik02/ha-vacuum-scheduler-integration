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

declare global {
  interface HTMLElement {
    __reactRoot?: Root;
    __vacuumSchedulerBackend?: HomeAssistantSchedulerBackend;
    __vacuumSchedulerCardConfig?: NormalizedVacuumSchedulerCardConfig;
    __vacuumSchedulerStore?: VacuumSchedulerCardStore;
  }
}

type Root = ReturnType<typeof createRoot>;

const BaseVacuumSchedulerCard = createHomeAssistantCardElement<VacuumSchedulerCardConfig>({
  assertConfig: assertVacuumSchedulerCardConfig,
  styles: cardStyles,
  styleId: 'vacuum-scheduler-card',
  disconnected: (element) => {
    element.__reactRoot?.unmount();
    element.__vacuumSchedulerStore?.dispose();
    delete element.__reactRoot;
    delete element.__vacuumSchedulerBackend;
    delete element.__vacuumSchedulerCardConfig;
    delete element.__vacuumSchedulerStore;
  },
  render: (element, props) => {
    const config = normalizeVacuumSchedulerCardConfig(props.config);
    const hass = (props.hass as HomeAssistantWithConnection | undefined) ?? {};
    if (
      !element.__vacuumSchedulerBackend ||
      config.selected_scheduler_id !== element.__vacuumSchedulerCardConfig?.selected_scheduler_id
    ) {
      element.__vacuumSchedulerStore?.dispose();
      element.__vacuumSchedulerBackend = new HomeAssistantSchedulerBackend(hass, config);
      element.__vacuumSchedulerStore = createVacuumSchedulerCardStore(
        element.__vacuumSchedulerBackend,
      );
    } else {
      element.__vacuumSchedulerBackend.updateHass(hass);
    }
    element.__vacuumSchedulerCardConfig = config;
    let container = element.querySelector(':scope > div') as HTMLElement | null;
    if (!container) {
      container = document.createElement('div');
      element.appendChild(container);
    }

    if (!element.__reactRoot) {
      element.__reactRoot = createRoot(container);
    }

    element.__reactRoot.render(
      <Language.Provider
        value={cardLanguage(props.hass as HomeAssistantWithConnection | undefined)}
      >
        <ha-card data-layout-id="card-shell">
          <VacuumSchedulerCardStoreProvider store={element.__vacuumSchedulerStore!}>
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
