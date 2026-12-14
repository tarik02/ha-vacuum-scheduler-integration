import { useEffect, useMemo } from 'preact/hooks';
import type { ReactNode } from 'react';
import type { Decorator } from '@storybook/preact-vite';
import { HomeAssistantSchedulerBackend } from '../../src/state/backends/home-assistant-scheduler-backend';
import {
  createVacuumSchedulerCardStore,
  VacuumSchedulerCardStoreProvider,
} from '../../src/state/vacuum-scheduler-store';
import { normalizeVacuumSchedulerCardConfig } from '../../src/card-config';
import type { StoryFixture } from '../fixtures/vacuum-scheduler-card.fixtures';
import { MockSchedulerBackendDevtool } from './mock-scheduler-backend-devtool';
import { createMockConnection } from './mock-connection';

function StoryStore({ fixture, children }: { fixture: StoryFixture; children: ReactNode }) {
  const connection = useMemo(() => createMockConnection(fixture), [fixture]);
  const store = useMemo(
    () =>
      createVacuumSchedulerCardStore(
        new HomeAssistantSchedulerBackend(
          { connection },
          normalizeVacuumSchedulerCardConfig(fixture.config),
        ),
      ),
    [connection, fixture.config],
  );
  useEffect(() => () => store.dispose(), [store]);
  return (
    <div>
      <VacuumSchedulerCardStoreProvider store={store}>{children}</VacuumSchedulerCardStoreProvider>
      {fixture.preview?.hideDevtool ? null : <MockSchedulerBackendDevtool backend={connection} />}
    </div>
  );
}
export const MockVacuumSchedulerCardStoreDecorator: Decorator<{ fixture: StoryFixture }> = (
  Story,
  context,
) => <StoryStore fixture={context.args.fixture}>{Story() as ReactNode}</StoryStore>;
