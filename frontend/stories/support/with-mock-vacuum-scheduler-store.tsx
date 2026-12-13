import { createContext } from 'preact';
import { useContext, useMemo } from 'preact/hooks';
import type { VNode } from 'preact';
import type { Decorator, StoryContext } from '@storybook/preact';
import { MockSchedulerBackend } from '../../src/state/backends/mock-scheduler-backend';
import {
  createVacuumSchedulerCardStore,
  VacuumSchedulerCardStoreProvider,
} from '../../src/state/vacuum-scheduler-store';
import { normalizeVacuumSchedulerCardConfig } from '../../src/card-config';
import { createFixtureState, type StoryFixture } from '../fixtures/vacuum-scheduler-card.fixtures';
import { MockSchedulerBackendDevtool } from './mock-scheduler-backend-devtool';

interface MockStoreDecoratorProps {
  fixture: StoryFixture;
  Story: () => VNode<{}>;
}

const MockSchedulerBackendContext = createContext<MockSchedulerBackend | undefined>(undefined);

interface FixtureStoryArgs {
  fixture?: StoryFixture;
}

function readFixtureFromContext(context: StoryContext<FixtureStoryArgs>): StoryFixture {
  const fixture = context.args.fixture;
  if (!fixture) {
    throw new Error('Expected Storybook fixture argument.');
  }
  return fixture;
}

const MockStoreRenderer = ({ fixture, Story }: MockStoreDecoratorProps) => {
  const baseConfig = useMemo(
    () => normalizeVacuumSchedulerCardConfig(fixture.config),
    [fixture.config],
  );

  const backend = useMemo(
    () =>
      new MockSchedulerBackend(createFixtureState(fixture.state), baseConfig, {
        schedulerId: fixture.state?.scheduler_id ?? fixture.config.selected_scheduler_id,
        loading: fixture.preview?.loading,
        errorMessage: fixture.preview?.errorMessage,
      }),
    [
      baseConfig,
      fixture.config.selected_scheduler_id,
      fixture.preview?.errorMessage,
      fixture.preview?.loading,
      fixture.id,
      fixture.state,
    ],
  );

  const store = useMemo(() => createVacuumSchedulerCardStore(backend), [backend]);

  return (
    <div>
      <MockSchedulerBackendContext.Provider value={backend}>
        <VacuumSchedulerCardStoreProvider store={store}>
          <Story />
        </VacuumSchedulerCardStoreProvider>
        {fixture.preview?.hideDevtool ? null : <MockSchedulerBackendDevtool backend={backend} />}
      </MockSchedulerBackendContext.Provider>
    </div>
  );
};

export const MockVacuumSchedulerCardStoreDecorator: Decorator<FixtureStoryArgs> = (Story, context) => {
  try {
    const fixture = readFixtureFromContext(context);
    return <MockStoreRenderer fixture={fixture} Story={() => <Story />} />;
  } catch {
    return <Story />;
  }
};

export const useMockSchedulerBackend = (): MockSchedulerBackend => {
  const backend = useContext(MockSchedulerBackendContext);
  if (!backend) {
    throw new Error(
      'Mock scheduler backend context is only available in stories that use MockVacuumSchedulerCardStoreDecorator.',
    );
  }
  return backend;
};
