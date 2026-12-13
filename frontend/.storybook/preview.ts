import type { Preview } from '@storybook/preact-vite';
import { ensureHaPreviewElements } from '../stories/support/ha-shims';
import { withVacuumStoryDecorator } from './storybook-shadow-decorator';

ensureHaPreviewElements();

const preview: Preview = {
  decorators: [withVacuumStoryDecorator],
  globalTypes: {
    theme: {
      description: 'Home Assistant theme',
      toolbar: {
        dynamicTitle: true,
        items: [
          { title: 'Light', value: 'light' },
          { title: 'Dark', value: 'dark' },
        ],
      },
    },
  },
  initialGlobals: {
    theme: 'light',
  },
  parameters: {
    layout: 'centered',
  },
};

export default preview;
