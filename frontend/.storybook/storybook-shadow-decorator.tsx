import { createPortal } from 'react-dom';
import { useEffect, useRef, useState } from 'preact/hooks';
import type { StoryContext } from 'storybook/preview-api';
import cardStyles from '../src/styles.css?raw';
import storyShellStyles from '../stories/support/story-shell.css?raw';
import uxCompositionStyles from '../stories/support/ux-compositions.css?raw';

const shadowScopeClass = 'story-scope';

const shadowStyles = `${storyShellStyles
  .replace(/:root/g, `.${shadowScopeClass}`)
  .replace(
    /\[data-ha-theme='dark'\]\s*\[data-story-shell\]/g,
    `.${shadowScopeClass}[data-ha-theme="dark"]`,
  )
  .replace(
    /\[data-ha-theme='light'\]\s*\[data-story-shell\]/g,
    `.${shadowScopeClass}[data-ha-theme="light"]`,
  )
  .replace(
    /\[data-story-hide-header='true'\]\s*\[data-story-shell\]/g,
    `[data-story-hide-header='true'][data-story-shell]`,
  )}
${cardStyles}
${uxCompositionStyles}`;

interface StoryShadowHostProps {
  context: StoryContext<unknown>;
  children: JSX.Element;
}

function readStoryTheme(context: StoryContext<unknown>): 'dark' | 'light' {
  return context.globals?.theme === 'dark' ? 'dark' : 'light';
}

const StoryShadowHost = ({ context, children }: StoryShadowHostProps) => {
  const hostRef = useRef<HTMLDivElement>(null);
  const [portalHost, setPortalHost] = useState<HTMLDivElement | null>(null);

  const theme = readStoryTheme(context);
  const initialThemeRef = useRef(theme);

  useEffect(() => {
    const host = hostRef.current;
    if (!host || host.shadowRoot) {
      return;
    }

    const shadow = host.attachShadow({ mode: 'open' });
    const style = document.createElement('style');
    style.textContent = shadowStyles;

    const scope = document.createElement('div');
    scope.className = shadowScopeClass;
    scope.setAttribute('data-story-shell', 'true');
    scope.setAttribute('data-ha-theme', initialThemeRef.current);

    shadow.append(style, scope);
    setPortalHost(scope);

    return () => {
      scope.remove();
      style.remove();
      setPortalHost(null);
      host.replaceChildren();
    };
  }, []);

  useEffect(() => {
    if (!portalHost) {
      return;
    }

    portalHost.setAttribute('data-ha-theme', theme);
  }, [portalHost, theme]);

  return <div ref={hostRef}>{portalHost ? createPortal(children, portalHost) : null}</div>;
};

export const withVacuumStoryDecorator: DecoratorFunction = (Story, context) => (
  <StoryShadowHost context={context}>
    <Story />
  </StoryShadowHost>
);
