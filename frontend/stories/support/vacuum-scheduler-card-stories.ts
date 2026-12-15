import type { Meta, StoryObj } from '@storybook/preact-vite';
import {
  vacuumSchedulerStoryFixtures,
  type StoryFixture,
} from '../fixtures/vacuum-scheduler-card.fixtures';
import VacuumSchedulerCardVariant from '../vacuum-scheduler-card-variant';
import { MockVacuumSchedulerCardStoreDecorator } from './with-mock-vacuum-scheduler-store';

export type VacuumSchedulerCardStory = StoryObj<typeof VacuumSchedulerCardVariant>;
export type VacuumSchedulerCardMeta = Meta<typeof VacuumSchedulerCardVariant>;

export const vacuumSchedulerCardStoryMeta = {
  component: VacuumSchedulerCardVariant,
  decorators: [MockVacuumSchedulerCardStoreDecorator],
  parameters: {
    docs: {
      story: {
        inline: true,
      },
    },
  },
  tags: ['autodocs'],
} satisfies Omit<VacuumSchedulerCardMeta, 'title'>;

export function getVacuumSchedulerStoryFixture(id: string): StoryFixture {
  const fixture = vacuumSchedulerStoryFixtures.find((entry) => entry.id === id);
  if (!fixture) {
    throw new Error(`Unknown story fixture: ${id}`);
  }
  return fixture;
}

export function createVacuumSchedulerCardStory(
  fixtureId: string,
  extraFixture: Partial<StoryFixture> = {},
): VacuumSchedulerCardStory {
  return {
    args: {
      fixture: {
        ...getVacuumSchedulerStoryFixture(fixtureId),
        ...extraFixture,
      },
    },
  };
}
