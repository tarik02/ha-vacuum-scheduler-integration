import type { Meta, StoryObj } from '@storybook/preact';
import { useGlobals } from 'storybook/preview-api';

import GuidedQueuePrototype from './ux-prototypes/guided-queue-prototype';
import CleaningPlanPrototype from './ux-prototypes/cleaning-plan-prototype';
import MinimalCardPrototype from './ux-prototypes/minimal-card-prototype';
import QueueComposerPrototype from './ux-prototypes/queue-composer-prototype';
import RoomTilesPrototype from './ux-prototypes/room-tiles-prototype';
import RoomsQueueTabsPrototype from './ux-prototypes/rooms-queue-tabs-prototype';
import type { StoryFixture } from './fixtures/vacuum-scheduler-card.fixtures';
import { getVacuumSchedulerStoryFixture } from './support/vacuum-scheduler-card-stories';
import { MockVacuumSchedulerCardStoreDecorator } from './support/with-mock-vacuum-scheduler-store';

interface UxPrototypeStoryArgs {
  fixture: StoryFixture;
}

const uxPrototypeFixture = getVacuumSchedulerStoryFixture('ux-prototypes');

const meta = {
  decorators: [MockVacuumSchedulerCardStoreDecorator],
  parameters: {
    docs: {
      story: {
        inline: true,
      },
    },
    layout: 'fullscreen',
  },
  title: 'Vacuum Scheduler Card/UX Prototypes',
} satisfies Meta<UxPrototypeStoryArgs>;

export default meta;
type Story = StoryObj<UxPrototypeStoryArgs>;

export const GuidedQueue: Story = {
  args: { fixture: uxPrototypeFixture },
  name: 'Quick launch',
  render: () => <GuidedQueuePrototype />,
};

export const RoomTiles: Story = {
  args: { fixture: uxPrototypeFixture },
  name: 'Selection tray',
  render: () => <RoomTilesPrototype />,
};

export const QueueComposer: Story = {
  args: { fixture: uxPrototypeFixture },
  name: 'Queue workbench',
  render: () => <QueueComposerPrototype />,
};

export const MinimalCard: Story = {
  args: { fixture: uxPrototypeFixture },
  name: 'Contextual baseline',
  render: () => <MinimalCardPrototype />,
};

export const RoomsQueueTabs: Story = {
  args: { fixture: uxPrototypeFixture },
  name: 'Queue / rooms workspace',
  render: () => <RoomsQueueTabsPrototype />,
};

export const CleaningPlan: Story = {
  args: { fixture: uxPrototypeFixture },
  name: 'Main + cleaning plan',
  render: () => {
    const [globals, updateGlobals] = useGlobals();
    const theme = globals.theme === 'dark' ? 'dark' : 'light';

    return (
      <CleaningPlanPrototype
        theme={theme}
        onThemeChange={(nextTheme) => {
          const url = new URL(window.location.href);
          url.searchParams.set('globals', `theme:${nextTheme}`);
          window.history.replaceState(window.history.state, '', url);
          updateGlobals({ theme: nextTheme });
        }}
      />
    );
  },
};
