import {
  createVacuumSchedulerCardFeatureStory,
  vacuumSchedulerCardStoryMeta,
  type VacuumSchedulerCardMeta,
  type VacuumSchedulerCardStory,
} from './support/vacuum-scheduler-card-stories';

const meta = {
  ...vacuumSchedulerCardStoryMeta,
  title: 'vacuum-scheduler-card/features',
} satisfies VacuumSchedulerCardMeta;

export default meta;
type Story = VacuumSchedulerCardStory;

export const VacuumStatus: Story = createVacuumSchedulerCardFeatureStory(
  'due-rooms',
  'vacuum-status',
);
export const ActiveRun: Story = createVacuumSchedulerCardFeatureStory('active-run', 'active-run');
export const ActiveRunIdle: Story = createVacuumSchedulerCardFeatureStory(
  'due-rooms',
  'active-run',
);
export const Issues: Story = createVacuumSchedulerCardFeatureStory('issues-visible', 'issues');
export const MopStrategy: Story = createVacuumSchedulerCardFeatureStory(
  'due-rooms',
  'mop-strategy',
);
export const Schedule: Story = createVacuumSchedulerCardFeatureStory(
  'schedule-expanded',
  'schedule',
);
export const ExpandedRoomLayout: Story = createVacuumSchedulerCardFeatureStory(
  'schedule-expanded',
  'rooms',
);
export const Rooms: Story = createVacuumSchedulerCardFeatureStory('dense-many-rooms', 'rooms');
