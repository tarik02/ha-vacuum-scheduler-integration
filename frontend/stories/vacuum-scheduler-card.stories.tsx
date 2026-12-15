import {
  createVacuumSchedulerCardStory,
  vacuumSchedulerCardStoryMeta,
  type VacuumSchedulerCardMeta,
  type VacuumSchedulerCardStory,
} from './support/vacuum-scheduler-card-stories';

const meta = {
  ...vacuumSchedulerCardStoryMeta,
  title: 'vacuum-scheduler-card',
} satisfies VacuumSchedulerCardMeta;

export default meta;
type Story = VacuumSchedulerCardStory;

export const Loading: Story = createVacuumSchedulerCardStory('loading');
export const Error: Story = createVacuumSchedulerCardStory('error');
export const EmptyState: Story = createVacuumSchedulerCardStory('empty-state');
export const ActiveRun: Story = createVacuumSchedulerCardStory('active-run');
export const DueRooms: Story = createVacuumSchedulerCardStory('due-rooms');
export const ScheduleExpanded: Story = createVacuumSchedulerCardStory('schedule-expanded');
export const IssuesVisible: Story = createVacuumSchedulerCardStory('issues-visible');
export const DenseManyRooms: Story = createVacuumSchedulerCardStory('dense-many-rooms');
export const Settings: Story = createVacuumSchedulerCardStory('settings');
export const Combined: Story = createVacuumSchedulerCardStory('combined');

export const Ukrainian: Story = createVacuumSchedulerCardStory('ukrainian');
export const Charging: Story = createVacuumSchedulerCardStory('charging');
