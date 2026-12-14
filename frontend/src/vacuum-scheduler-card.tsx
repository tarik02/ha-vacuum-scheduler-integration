import { Language, cardLanguage } from './i18n';
import { createRoot } from 'preact/compat/client';
import {
  createHomeAssistantCardElement,
  type HomeAssistantConfigForm,
  type HomeAssistantGridOptions,
} from './runtime';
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
  connected: (element, props) => {
    const normalizedConfig = normalizeVacuumSchedulerCardConfig(props.config);
    const backend = new HomeAssistantSchedulerBackend(
      (props.hass as HomeAssistantWithConnection | undefined) ?? {},
      normalizedConfig,
    );
    element.__vacuumSchedulerBackend = backend;
    element.__vacuumSchedulerCardConfig = normalizedConfig;
    element.__vacuumSchedulerStore = createVacuumSchedulerCardStore(backend);
  },
  hassChanged: (element, props) => {
    element.__vacuumSchedulerBackend!.updateHass(props.hass as HomeAssistantWithConnection);
  },
  disconnected: (element) => {
    element.__reactRoot?.unmount();
    element.__vacuumSchedulerStore?.dispose();
    delete element.__reactRoot;
    delete element.__vacuumSchedulerBackend;
    delete element.__vacuumSchedulerCardConfig;
    delete element.__vacuumSchedulerStore;
  },
  render: (element, props) => {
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
            <VacuumSchedulerCardContent config={element.__vacuumSchedulerCardConfig!} />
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

  static getConfigForm(): HomeAssistantConfigForm {
    return {
      schema: [
        {
          name: 'title',
          selector: {
            text: {},
          },
        },
        {
          name: 'selected_scheduler_id',
          selector: {
            integration: {
              domain: 'vacuum_scheduler',
            },
          },
        },
      ],
    };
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
  description: 'Vacuum Scheduler room cadence and Dreame run control card.',
  documentationURL: 'https://github.com/tarik02/ha-vacuum-scheduler-integration',
  name: 'Vacuum Scheduler Card',
  type: CARD_TAG_NAME,
};
