import { Language, cardLanguage } from './i18n';
import { createRoot } from 'preact/compat/client';
import {
  CARD_TYPE,
  DEFAULT_FEATURE_LAYOUT,
  normalizeVacuumSchedulerCardConfig,
  type VacuumSchedulerCardConfig,
} from './card-config';
import type { HomeAssistantWithConnection } from './ha-client';
import { installElementStyles } from './runtime';
import cardStyles from './styles.css?inline';
import {
  compactVacuumSchedulerCardConfig,
  VacuumSchedulerCardSettings,
} from './vacuum-scheduler-card-settings';

export const VACUUM_SCHEDULER_CARD_EDITOR_TAG_NAME = 'vacuum-scheduler-card-editor';

type Root = ReturnType<typeof createRoot>;

export class VacuumSchedulerCardEditorElement extends HTMLElement {
  private config: VacuumSchedulerCardConfig = {
    type: CARD_TYPE,
    feature_layout: DEFAULT_FEATURE_LAYOUT.map((feature) => ({ ...feature })),
  };

  private container?: HTMLDivElement;

  private root?: Root;

  private hassValue?: HomeAssistantWithConnection;

  set hass(value: HomeAssistantWithConnection | undefined) {
    this.hassValue = value;
    this.render();
  }

  get hass(): HomeAssistantWithConnection | undefined {
    return this.hassValue;
  }

  connectedCallback(): void {
    installElementStyles(this, cardStyles, 'vacuum-scheduler-card');
    if (!this.container) {
      this.container = document.createElement('div');
      this.appendChild(this.container);
      this.root = createRoot(this.container);
    }
    this.render();
  }

  disconnectedCallback(): void {
    this.root?.unmount();
    this.container?.remove();
    this.root = undefined;
    this.container = undefined;
  }

  setConfig(config: VacuumSchedulerCardConfig): void {
    this.config = compactVacuumSchedulerCardConfig({
      ...config,
      feature_layout: normalizeVacuumSchedulerCardConfig(config).feature_layout,
      type: CARD_TYPE,
    });
    this.render();
  }

  private handleConfigChanged = (config: VacuumSchedulerCardConfig): void => {
    this.config = config;
    this.dispatchEvent(
      new CustomEvent('config-changed', {
        bubbles: true,
        composed: true,
        detail: { config },
      }),
    );
    this.render();
  };

  private render(): void {
    if (!this.root) {
      return;
    }

    this.root.render(
      <Language.Provider value={cardLanguage(this.hassValue)}>
        <VacuumSchedulerCardSettings
          config={this.config}
          hass={this.hassValue}
          onConfigChanged={this.handleConfigChanged}
        />
      </Language.Provider>,
    );
  }
}
