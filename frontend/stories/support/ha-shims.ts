import * as mdiIcons from '@mdi/js';

const HYPHENATED_TO_CAMEL_RE = /(^|[-_])(.)/g;

function toCamelIconName(value: string): string {
  const normalized = value
    .trim()
    .replace(HYPHENATED_TO_CAMEL_RE, (_, __, char) => char.toUpperCase());
  return `mdi${normalized.charAt(0).toUpperCase()}${normalized.slice(1)}`;
}

function resolveMdiPath(icon: string): string | null {
  if (!icon.startsWith('mdi:')) {
    return null;
  }

  const normalized = icon.slice(4);
  const key = toCamelIconName(normalized);
  const path = (mdiIcons as Record<string, string>)[key];
  return path ?? null;
}

class HaCardElement extends HTMLElement {
  private readonly root: ShadowRoot;

  private readonly styleElement: HTMLStyleElement;

  constructor() {
    super();
    this.root = this.attachShadow({ mode: 'open' });

    this.styleElement = document.createElement('style');
    this.styleElement.textContent = `
    :host {
      display: flex;
      flex-direction: column;
      height: 100%;
      background: var(--ha-card-background, var(--card-background-color, #fff));
      backdrop-filter: var(--ha-card-backdrop-filter, none);
      box-shadow: var(--ha-card-box-shadow, none);
      box-sizing: border-box;
      border-radius: var(--ha-card-border-radius, var(--ha-border-radius-lg));
      border-width: var(--ha-card-border-width, 1px);
      border-style: solid;
      border-color: var(--ha-card-border-color, var(--divider-color, #e0e0e0));
      color: var(--primary-text-color);
      transition: 0.3s ease-out;
      position: relative;
  }
    `;

    const wrapper = document.createElement('slot');
    this.root.appendChild(wrapper);

    this.root.append(this.styleElement);
  }
}

class HaIconElement extends HTMLElement {
  private iconValue = '';

  private readonly root: ShadowRoot;

  private readonly styleElement: HTMLStyleElement;

  private readonly svg: SVGSVGElement;

  private readonly pathElement: SVGPathElement;

  private readonly fallback: HTMLSpanElement;

  constructor() {
    super();
    this.root = this.attachShadow({ mode: 'open' });

    this.styleElement = document.createElement('style');
    this.styleElement.textContent = `
      :host {
        align-items: center;
        box-sizing: border-box;
        color: currentColor;
        display: inline-flex;
        flex: 0 0 auto;
        height: var(--mdc-icon-size, 24px);
        justify-content: center;
        line-height: 0;
        min-height: var(--mdc-icon-size, 24px);
        min-width: var(--mdc-icon-size, 24px);
        overflow: hidden;
        vertical-align: middle;
        width: var(--mdc-icon-size, 24px);
      }

      svg,
      span {
        display: block;
      }

      svg[hidden],
      span[hidden] {
        display: none !important;
      }

      svg {
        fill: currentColor;
        height: 100%;
        width: 100%;
      }

      span {
        color: rgba(91, 111, 121, 0.72);
        font-size: 12px;
        font-weight: 700;
        line-height: 1;
      }
    `;

    this.svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    this.svg.setAttribute('viewBox', '0 0 24 24');
    this.svg.setAttribute('aria-hidden', 'true');
    this.svg.setAttribute('focusable', 'false');

    this.pathElement = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    this.svg.append(this.pathElement);

    this.fallback = document.createElement('span');
    this.fallback.setAttribute('aria-hidden', 'true');
    this.fallback.textContent = '?';

    this.root.append(this.styleElement, this.svg, this.fallback);
  }

  static get observedAttributes(): string[] {
    return ['icon'];
  }

  connectedCallback(): void {
    if (!this.iconValue) {
      this.iconValue = this.getAttribute('icon') ?? '';
    }
    this.render();
  }

  attributeChangedCallback(): void {
    this.iconValue = this.getAttribute('icon') ?? '';
    this.render();
  }

  get icon(): string {
    return this.iconValue;
  }

  set icon(value: string) {
    this.iconValue = value;
    if (this.getAttribute('icon') !== value) {
      this.setAttribute('icon', value);
      return;
    }
    this.render();
  }

  private render(): void {
    const icon = this.iconValue;
    const path = resolveMdiPath(icon);
    const label = icon.replace(/^mdi:/, '').replaceAll('-', ' ');

    this.svg.toggleAttribute('hidden', path === null);
    this.fallback.hidden = path !== null;
    this.pathElement.setAttribute('d', path ?? '');
    this.setAttribute('role', 'img');
    this.setAttribute('aria-label', label);
  }
}

export function ensureHaPreviewElements(): void {
  const definitions: Array<[string, CustomElementConstructor]> = [
    ['ha-card', HaCardElement],
    ['ha-icon', HaIconElement],
  ];

  for (const [tagName, element] of definitions) {
    if (!customElements.get(tagName)) {
      customElements.define(tagName, element);
    }
  }
}
