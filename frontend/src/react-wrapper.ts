import { createRoot } from 'preact/compat/client';
import { h, type JSX } from 'preact';

type Root = ReturnType<typeof createRoot>;

export interface ReactCustomElementOptions<TProps> {
  render: (container: HTMLElement, props: TProps) => Root;
}

export function createReactCustomElement<TProps extends Record<string, unknown>>(
  component: (props: TProps) => JSX.Element,
  options: {
    observedAttributes?: string[];
    defaultProps?: Partial<TProps>;
  } = {},
): CustomElementConstructor {
  const { observedAttributes = [], defaultProps = {} } = options;

  return class ReactCustomElement extends HTMLElement {
    private root: Root | null = null;
    private props: TProps = { ...defaultProps } as TProps;

    static get observedAttributes(): string[] {
      return observedAttributes;
    }

    connectedCallback(): void {
      const container = document.createElement('div');
      this.appendChild(container);
      this.root = createRoot(container);
      this.update();
    }

    disconnectedCallback(): void {
      this.root?.unmount();
      this.root = null;
    }

    attributeChangedCallback(
      name: string,
      _oldValue: string | null,
      newValue: string | null,
    ): void {
      (this.props as Record<string, unknown>)[name] = newValue;
      this.update();
    }

    set propsSetter(props: Partial<TProps>) {
      this.props = { ...this.props, ...props };
      this.update();
    }

    private update(): void {
      if (this.root) {
        this.root.render(h(component, this.props));
      }
    }
  };
}
