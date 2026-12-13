declare global {
  interface Window {
    customCards?: Array<{
      type: string;
      name: string;
      description: string;
      documentationURL?: string;
    }>;
  }
}

export interface HomeAssistantConfigForm {
  schema: Array<Record<string, unknown>>;
}

export interface HomeAssistantGridOptions {
  columns?: number;
  rows?: number;
  min_columns?: number;
  min_rows?: number;
  max_columns?: number;
  max_rows?: number;
}

export interface HomeAssistantCardElement<TConfig> extends HTMLElement {
  config?: Readonly<TConfig>;
  hass?: unknown;
  setConfig(config: TConfig): void;
}

export function assertObject(value: unknown): asserts value is Record<string, unknown> {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    throw new Error('Configuration should be an object.');
  }
}

export function defineCustomElement(tagName: string, elementClass: CustomElementConstructor): void {
  if (!customElements.get(tagName)) {
    customElements.define(tagName, elementClass);
  }
}

export function registerCustomCard(definition: {
  type: string;
  name: string;
  description: string;
  documentationURL?: string;
}): void {
  const customCards = ((
    window as typeof window & { customCards?: typeof Window.prototype.customCards }
  ).customCards ??= []);
  const exists = customCards.some((entry) => entry.type === definition.type);
  if (!exists) {
    customCards.push(definition);
  }
}

export function installElementStyles(element: HTMLElement, cssText: string, styleId: string): void {
  if (element.querySelector(`:scope > style[data-style-id="${styleId}"]`)) {
    return;
  }
  const styleElement = document.createElement('style');
  styleElement.dataset.styleId = styleId;
  styleElement.textContent = cssText;
  element.prepend(styleElement);
}

export function createHomeAssistantCardElement<TConfig>(options: {
  assertConfig?: (config: unknown) => asserts config is TConfig;
  connected?: (
    element: HTMLElement,
    props: { config?: Readonly<TConfig>; hass?: unknown },
  ) => void;
  hassChanged?: (
    element: HTMLElement,
    props: { config?: Readonly<TConfig>; hass?: unknown },
  ) => void;
  render: (element: HTMLElement, props: { config?: Readonly<TConfig>; hass?: unknown }) => void;
  disconnected?: (element: HTMLElement) => void;
  styles?: string;
  styleId?: string;
}): { new (): HomeAssistantCardElement<TConfig> } {
  const validateConfig: ((config: unknown) => void) | undefined = options.assertConfig;

  return class HomeAssistantCardElement extends HTMLElement {
    private _config?: Readonly<TConfig>;
    private _hass?: unknown;

    set config(value: Readonly<TConfig> | undefined) {
      this.setConfig(value as TConfig);
    }

    get config(): Readonly<TConfig> | undefined {
      return this._config;
    }

    setConfig(config: TConfig): void {
      if (validateConfig) {
        validateConfig(config);
      }
      this._config = Object.freeze({ ...(config as Record<string, unknown>) }) as Readonly<TConfig>;
      this.update();
    }

    set hass(value: unknown) {
      this._hass = value;
      if (this.isConnected) {
        options.hassChanged?.(this, { config: this._config, hass: this._hass });
      }
      this.update();
    }

    get hass(): unknown {
      return this._hass;
    }

    connectedCallback(): void {
      if (options.styles) {
        installElementStyles(this, options.styles, options.styleId ?? 'home-assistant-card');
      }
      options.connected?.(this, { config: this._config, hass: this._hass });
      this.update();
    }

    disconnectedCallback(): void {
      options.disconnected?.(this);
    }

    private update(): void {
      if (this.isConnected) {
        options.render(this, { config: this._config, hass: this._hass });
      }
    }
  };
}
