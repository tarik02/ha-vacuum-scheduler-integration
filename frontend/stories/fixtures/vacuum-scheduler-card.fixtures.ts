import { DEFAULT_FEATURE_LAYOUT, type VacuumSchedulerCardConfig } from '../../src/card-config';
import type { VacuumSchedulerState } from '../../src/domain';

export interface StoryFixture {
  language?: string;
  config: VacuumSchedulerCardConfig;
  id: string;
  preview?: {
    debugMessage?: string;
    expandedRoomIds?: string[];
    errorMessage?: string;
    hideDevtool?: boolean;
    loading?: boolean;
    scheduler_id?: string;
    selectedRoomIds?: string[];
  };
  state?: VacuumSchedulerState;
  storyMode?: 'card' | 'settings' | 'combined';
  hideHeader?: boolean;
  title: string;
  viewport: { height: number; width: number };
}

export const STORY_ID = 'vacuum-scheduler-card';
const TEST_RENDER_WIDTH = 500;

const baseConfig: VacuumSchedulerCardConfig = {
  title: 'Vacuum Scheduler',
  selected_scheduler_id: 'scheduler-1',
  type: 'custom:vacuum-scheduler-card',
};

const combinedConfig: VacuumSchedulerCardConfig = {
  ...baseConfig,
  feature_layout: DEFAULT_FEATURE_LAYOUT.map((feature) => ({
    ...feature,
    visible: feature.id === 'issues' ? false : feature.visible,
  })),
};

const settingsConfig: VacuumSchedulerCardConfig = {
  ...baseConfig,
  feature_layout: DEFAULT_FEATURE_LAYOUT.map((feature) => ({ ...feature })),
};

const baseState: VacuumSchedulerState = {
  active_run: null,
  scheduler_id: 'scheduler-1',
  due_room_ids: ['living-room', 'kitchen'],
  enabled: true,
  last_error: null,
  last_skip_reason: null,
  mop_after_vacuum_strategy: 'per_room',
  room_order: ['living-room', 'kitchen', 'bedroom'],
  rooms: [
    {
      cleaning_mode: 'vacuum_mop',
      due: true,
      enabled: true,
      frequency_days: 3,
      id: 'living-room',
      last_cleaned: '2026-05-01T06:30:00+00:00',
      mop_passes: 2,
      name: 'Living room',
      next_clean: '2026-05-03T08:00:00+00:00',
      repeats: 2,
      segment_id: 11,
      suction_level: 2,
      water_volume: 3,
    },
    {
      cleaning_mode: 'vacuum',
      due: true,
      enabled: true,
      frequency_days: 2,
      id: 'kitchen',
      last_cleaned: '2026-04-30T09:10:00+00:00',
      mop_passes: 1,
      name: 'Kitchen',
      next_clean: '2026-05-02T08:00:00+00:00',
      repeats: 1,
      segment_id: 12,
      suction_level: 3,
      water_volume: 1,
    },
    {
      cleaning_mode: 'mop',
      due: false,
      enabled: false,
      frequency_days: 5,
      id: 'bedroom',
      last_cleaned: null,
      mop_passes: 2,
      name: 'Bedroom',
      next_clean: '2026-05-06T08:00:00+00:00',
      repeats: 1,
      segment_id: 13,
      suction_level: 1,
      water_volume: 4,
    },
  ],
  schedule: [
    {
      days: ['monday', 'wednesday', 'friday'],
      enabled: true,
      id: 'schedule-1',
      time: '08:30',
    },
    {
      days: ['saturday'],
      enabled: false,
      id: 'schedule-2',
      time: '10:15',
    },
  ],
  vacuum_entity: 'vacuum.valetudo_windyseveralskunk',
  vacuum_status: {
    battery_level: '84',
    dock_status: 'docked',
    error: 'none',
    fan: 'turbo',
    mode: 'vacuum_mop',
    mop_attachment: 'installed',
    state: 'idle',
    status_flag: 'ready',
    water: 'medium',
  },
};

function cloneState(state: VacuumSchedulerState): VacuumSchedulerState {
  try {
    return structuredClone(state);
  } catch {
    return JSON.parse(JSON.stringify(state));
  }
}

function cloneConfig(config: VacuumSchedulerCardConfig): VacuumSchedulerCardConfig {
  try {
    return structuredClone(config);
  } catch {
    return JSON.parse(JSON.stringify(config));
  }
}

function denseState(): VacuumSchedulerState {
  const state = cloneState(baseState);
  state.rooms = [
    ...state.rooms,
    {
      cleaning_mode: 'vacuum_mop',
      due: false,
      enabled: true,
      frequency_days: 7,
      id: 'hallway',
      last_cleaned: '2026-04-28T07:00:00+00:00',
      mop_passes: 1,
      name: 'Hallway',
      next_clean: '2026-05-05T08:00:00+00:00',
      repeats: 2,
      segment_id: 14,
      suction_level: 2,
      water_volume: 2,
    },
    {
      cleaning_mode: 'vacuum',
      due: true,
      enabled: true,
      frequency_days: 4,
      id: 'office',
      last_cleaned: '2026-04-27T07:00:00+00:00',
      mop_passes: 1,
      name: 'Office',
      next_clean: '2026-05-02T07:30:00+00:00',
      repeats: 3,
      segment_id: 15,
      suction_level: 3,
      water_volume: 1,
    },
    {
      cleaning_mode: 'mop_after_vacuum',
      due: false,
      enabled: true,
      frequency_days: 6,
      id: 'bathroom',
      last_cleaned: '2026-04-29T07:00:00+00:00',
      mop_passes: 2,
      name: 'Bathroom',
      next_clean: '2026-05-07T07:30:00+00:00',
      repeats: 1,
      segment_id: 16,
      suction_level: 1,
      water_volume: 5,
    },
  ];
  state.room_order = ['living-room', 'kitchen', 'bedroom', 'hallway', 'office', 'bathroom'];
  state.schedule.push({
    days: ['tuesday', 'thursday', 'sunday'],
    enabled: true,
    id: 'schedule-3',
    time: '18:45',
  });
  state.active_run = {
    run_id: 'run-morning-clean',
    current_step_id: 'step-office-vacuum',
    source: 'scheduled',
    started_at: '2026-05-02T05:20:00+00:00',
    status: 'running',
    steps: [
      {
        step_id: 'step-living-room-vacuum',
        kind: 'vacuum',
        iterations: 2,
        room_id: 'living-room',
        room_name: 'Living room',
        segment_id: 11,
        suction_level: 2,
        started_at: '2026-05-02T05:20:00+00:00',
        finished_at: '2026-05-02T05:35:00+00:00',
        status: 'done',
      },
      {
        step_id: 'step-living-room-mop',
        kind: 'mop',
        room_id: 'living-room',
        room_name: 'Living room',
        segment_id: 11,
        water_volume: 3,
        started_at: '2026-05-02T05:35:00+00:00',
        finished_at: '2026-05-02T05:46:00+00:00',
        status: 'done',
      },
      {
        step_id: 'step-office-vacuum',
        kind: 'vacuum',
        iterations: 3,
        room_id: 'office',
        room_name: 'Office',
        segment_id: 15,
        suction_level: 3,
        started_at: '2026-05-02T05:46:00+00:00',
        status: 'running',
      },
      {
        step_id: 'step-kitchen-vacuum',
        kind: 'vacuum',
        iterations: 1,
        room_id: 'kitchen',
        room_name: 'Kitchen',
        segment_id: 12,
        suction_level: 3,
        status: 'pending',
      },
    ],
  };
  return state;
}

const activeRunState = denseState();

const uxPrototypeState = denseState();
uxPrototypeState.active_run = null;
uxPrototypeState.vacuum_status = {
  ...uxPrototypeState.vacuum_status,
  state: 'idle',
  status_flag: 'ready',
};

const issuesState = (() => {
  const state = cloneState(baseState);
  state.last_error = 'Failed to call Dreame service: timeout while starting clean.';
  state.last_skip_reason = 'Kitchen skipped today because mop pads are drying.';
  return state;
})();

const ukrainianState = cloneState(baseState);
ukrainianState.rooms.forEach((room, i) => {
  room.name = ['Вітальня', 'Кухня', 'Спальня'][i];
});
ukrainianState.favorites = [
  {
    name: 'Після вечері',
    steps: [{ room_id: 'kitchen', kind: 'vacuum', iterations: 1, suction_level: 2 }],
  },
  { name: 'Помити кухню', steps: [{ room_id: 'kitchen', kind: 'mop', water_volume: 2 }] },
];
ukrainianState.next_scheduled = '2026-12-15T08:30:00Z';
const ukrainianCard: StoryFixture = {
  id: 'ukrainian',
  title: 'ukrainian',
  language: 'uk',
  viewport: { height: 850, width: 360 },
  config: { ...baseConfig, title: undefined },
  state: ukrainianState,
};
export const vacuumSchedulerStoryFixtures: StoryFixture[] = [
  ukrainianCard,
  {
    ...ukrainianCard,
    id: 'charging',
    title: 'charging',
    state: {
      ...ukrainianState,
      vacuum_status: { state: 'docked', battery_level: '18', error: 'Low battery' },
      active_run: {
        run_id: 'charging-1',
        source: 'custom',
        started_at: '2026-12-11T14:15:07Z',
        status: 'waiting_for_charge',
        current_step_id: null,
        steps: [
          {
            step_id: 'pass-1',
            room_id: 'bedroom',
            room_name: 'Спальня',
            segment_id: 13,
            status: 'pending',
            kind: 'mop',
            water_volume: 3,
          },
        ],
      },
    },
  },
  {
    config: baseConfig,
    id: 'loading',
    preview: { loading: true },
    title: 'loading',
    viewport: { height: 900, width: TEST_RENDER_WIDTH },
  },
  {
    config: baseConfig,
    id: 'error',
    preview: { errorMessage: 'Home Assistant websocket API is unavailable.' },
    title: 'error',
    viewport: { height: 900, width: TEST_RENDER_WIDTH },
  },
  {
    config: baseConfig,
    id: 'empty-state',
    state: {
      ...cloneState(baseState),
      due_room_ids: [],
      room_order: [],
      rooms: [],
      schedule: [],
      vacuum_entity: 'vacuum.unassigned',
    },
    title: 'empty-state',
    viewport: { height: 900, width: TEST_RENDER_WIDTH },
  },
  {
    config: baseConfig,
    id: 'active-run',
    preview: { expandedRoomIds: ['living-room', 'kitchen'] },
    state: activeRunState,
    title: 'active-run',
    viewport: { height: 1200, width: TEST_RENDER_WIDTH },
  },
  {
    config: baseConfig,
    id: 'due-rooms',
    preview: { selectedRoomIds: ['living-room', 'kitchen'] },
    state: cloneState(baseState),
    title: 'due-rooms',
    viewport: { height: 1050, width: TEST_RENDER_WIDTH },
  },
  {
    config: baseConfig,
    id: 'schedule-expanded',
    preview: { expandedRoomIds: ['living-room'] },
    state: cloneState(baseState),
    title: 'schedule-expanded',
    viewport: { height: 1100, width: TEST_RENDER_WIDTH },
  },
  {
    config: baseConfig,
    id: 'issues-visible',
    state: issuesState,
    title: 'issues-visible',
    viewport: { height: 980, width: TEST_RENDER_WIDTH },
  },
  {
    config: baseConfig,
    id: 'dense-many-rooms',
    preview: { expandedRoomIds: ['office', 'bathroom'] },
    state: denseState(),
    title: 'dense-many-rooms',
    viewport: { height: 1400, width: TEST_RENDER_WIDTH },
  },
  {
    config: baseConfig,
    id: 'ux-prototypes',
    preview: { hideDevtool: true },
    state: uxPrototypeState,
    title: 'ux-prototypes',
    viewport: { height: 1100, width: TEST_RENDER_WIDTH },
  },
  {
    config: cloneConfig(settingsConfig),
    id: 'settings',
    storyMode: 'settings',
    title: 'settings',
    viewport: { height: 900, width: 450 },
  },
  {
    config: cloneConfig(combinedConfig),
    id: 'combined',
    storyMode: 'combined',
    state: cloneState(baseState),
    title: 'combined',
    viewport: { height: 1100, width: 980 },
  },
];

export function createFixtureState(
  state: VacuumSchedulerState | undefined,
): VacuumSchedulerState | undefined {
  return state ? cloneState(state) : undefined;
}
