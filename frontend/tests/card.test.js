import { expect, it, vi } from 'vitest';
import '../../custom_components/vacuum_scheduler/www/vacuum-scheduler-card.js';

const mockState = {
  active_run: null,
  scheduler_id: 'scheduler-1',
  scheduler_name: 'Snapshot Scheduler',
  due_room_ids: ['room-kitchen'],
  enabled: true,
  last_error: null,
  last_skip_reason: null,
  mop_after_vacuum_strategy: 'per_room',
  room_order: ['room-kitchen'],
  rooms: [
    {
      cleaning_mode: 'vacuum',
      due: true,
      enabled: true,
      frequency_days: 2,
      id: 'room-kitchen',
      last_cleaned: '2026-05-01T10:00:00Z',
      mop_passes: 1,
      name: 'Kitchen',
      next_clean: '2026-05-02T10:00:00Z',
      repeats: 1,
      segment_id: 1,
      suction_level: 2,
      water_volume: 1,
    },
  ],
  schedule: [
    {
      days: ['monday', 'wednesday'],
      enabled: true,
      id: 'schedule-1',
      time: '08:15',
    },
  ],
  vacuum_entity: 'vacuum.snapshot',
  vacuum_status: {
    battery_level: '94',
    dock_status: 'docked',
    state: 'idle',
  },
};

it('shows the interrupted pass as pending and allows pausing automatic retry', async () => {
  const charging = {
    ...mockState,
    vacuum_status: { state: 'docked', battery_level: '12', error: 'No error' },
    active_run: {
      run_id: 'run-1',
      available_actions: ['cancel', 'pause'],
      source: 'custom',
      status: 'waiting_for_charge',
      started_at: '2026-12-11T14:15:07Z',
      current_step_id: null,
      steps: [
        {
          step_id: 'mop-1',
          room_id: '6',
          room_name: 'Bedroom',
          segment_id: 6,
          kind: 'mop',
          water_volume: 3,
          status: 'pending',
        },
      ],
    },
  };
  const card = document.createElement('vacuum-scheduler-card');
  const sendMessagePromise = vi.fn().mockResolvedValue(charging);
  card.setConfig({ type: 'custom:vacuum-scheduler-card' });
  card.hass = {
    connection: {
      sendMessagePromise,
      subscribeMessage: async (cb) => {
        cb([charging]);
        return () => {};
      },
    },
  };
  document.body.append(card);
  try {
    expect(card.textContent).toContain('Waiting for full charge');
    expect(card.textContent).toContain('Bedroom · Mop');
    expect(card.textContent).toContain('At the dock');
    expect(card.textContent).toContain('0/1 steps done');
    const pause = Array.from(card.querySelectorAll('button')).find(
      (button) => button.textContent.trim() === 'Pause',
    );
    pause.click();
    await vi.waitFor(() =>
      expect(sendMessagePromise).toHaveBeenCalledWith({
        type: 'vacuum_scheduler/pause_run',
        scheduler_id: 'scheduler-1',
        run_id: 'run-1',
      }),
    );
  } finally {
    card.remove();
  }
});

it('saves a one-off wet clean and starts the shared favorite with both passes', async () => {
  const room = { ...mockState.rooms[0], name: 'Кухня', water_volume: 3, mop_passes: 2 };
  const state = { ...mockState, rooms: [room] };
  const step = { room_id: room.id, kind: 'mop', water_volume: 3 };
  const favorite = { name: 'Ввечері', steps: [step, step] };
  const sendMessagePromise = vi
    .fn()
    .mockResolvedValue({ ...state, favorites: [{ ...favorite, id: 'a', revision: 1 }] });
  const card = document.createElement('vacuum-scheduler-card');
  card.setConfig({ type: 'custom:vacuum-scheduler-card' });
  card.hass = {
    locale: { language: 'uk' },
    connection: {
      sendMessagePromise,
      subscribeMessage: async (cb) => {
        cb([state]);
        return () => {};
      },
    },
  };
  document.body.append(card);
  const click = async (text) => {
    const button = await vi.waitFor(() => {
      const match = [...card.querySelectorAll('button')].find((item) =>
        item.textContent.trim().startsWith(text),
      );
      expect(match?.disabled).toBe(false);
      return match;
    });
    button.click();
  };
  try {
    await click('Кухня');
    await click('Вологе');
    await click('В улюблені');
    const input = await vi.waitFor(() => {
      const field = card.querySelector('input');
      expect(field).toBeTruthy();
      return field;
    });
    input.value = favorite.name;
    input.dispatchEvent(new Event('input', { bubbles: true }));
    await click('Зберегти');
    await click('Ввечері');
    expect(sendMessagePromise.mock.calls).toEqual([
      [
        {
          type: 'vacuum_scheduler/save_favorite',
          scheduler_id: 'scheduler-1',
          favorite,
        },
      ],
      [
        {
          type: 'vacuum_scheduler/start_plan',
          scheduler_id: 'scheduler-1',
          source: 'custom',
          steps: favorite.steps,
        },
      ],
    ]);
  } finally {
    card.remove();
  }
});

it('starts selected rooms in scheduler order and defers mopping until all vacuum passes finish', async () => {
  const kitchen = { ...mockState.rooms[0], water_volume: 2 };
  const hall = { ...kitchen, id: 'hall', name: 'Hall', repeats: 2, water_volume: 3 };
  const state = {
    ...mockState,
    rooms: [kitchen, hall],
    room_order: ['hall', kitchen.id],
    mop_after_vacuum_strategy: 'after_all',
    favorites: [
      {
        name: 'Whole home',
        id: 'whole',
        revision: 1,
        steps: [{ room_id: 'missing', kind: 'mop', water_volume: 2 }],
      },
    ],
  };
  const sendMessagePromise = vi.fn().mockResolvedValue(state);
  const card = document.createElement('vacuum-scheduler-card');
  card.setConfig({ type: 'custom:vacuum-scheduler-card' });
  card.hass = {
    language: 'en',
    connection: {
      sendMessagePromise,
      subscribeMessage: async (cb) => {
        cb([state]);
        return () => {};
      },
    },
  };
  document.body.append(card);
  try {
    const button = (text) =>
      [...card.querySelectorAll('button')].find((item) => item.textContent.trim().startsWith(text));
    expect(button('Whole home').disabled).toBe(true);
    button('Kitchen').click();
    await vi.waitFor(() => expect(button('Start cleaning (1)')).toBeDefined());
    button('Hall').click();
    await vi.waitFor(() => expect(button('Start cleaning (2)')).toBeDefined());
    button('Both').click();
    await vi.waitFor(() => expect(button('Both').getAttribute('aria-pressed')).toBe('true'));
    button('Start cleaning').click();
    expect(sendMessagePromise).toHaveBeenCalledWith({
      type: 'vacuum_scheduler/start_plan',
      scheduler_id: 'scheduler-1',
      source: 'custom',
      steps: [
        { room_id: 'hall', kind: 'vacuum', iterations: 2, suction_level: 2 },
        { room_id: kitchen.id, kind: 'vacuum', iterations: 1, suction_level: 2 },
        { room_id: 'hall', kind: 'mop', water_volume: 3 },
        { room_id: kitchen.id, kind: 'mop', water_volume: 2 },
      ],
    });
  } finally {
    card.remove();
  }
});

it('renames a shared plan in place, keeping its settings and blocking conflicting names', async () => {
  const previous = {
    id: 'evening',
    revision: 3,
    name: 'Evening',
    steps: [
      { room_id: 'room-kitchen', kind: 'vacuum', iterations: 3, suction_level: 1 },
      { room_id: 'room-kitchen', kind: 'mop', water_volume: 4 },
    ],
  };
  const morning = { ...previous, id: 'morning', name: 'Morning' };
  const state = { ...mockState, favorites: [previous, morning] };
  const updated = { ...previous, name: 'After dinner' };
  const sendMessagePromise = vi.fn().mockResolvedValue({ ...state, favorites: [updated, morning] });
  const card = document.createElement('vacuum-scheduler-card');
  card.setConfig({ type: 'custom:vacuum-scheduler-card' });
  card.hass = {
    connection: {
      sendMessagePromise,
      subscribeMessage: async (cb) => {
        cb([state]);
        return () => {};
      },
    },
  };
  document.body.append(card);
  const button = (text) =>
    [...card.querySelectorAll('button')].find((item) => item.textContent.trim() === text);
  try {
    button('Edit').click();
    await vi.waitFor(() =>
      expect(button('Evening').getAttribute('aria-label')).toBe('Edit Evening'),
    );
    button('Evening').click();
    await vi.waitFor(() => expect(card.querySelector('input')?.value).toBe('Evening'));
    const rename = (name) => {
      const field = card.querySelector('input');
      field.value = name;
      field.dispatchEvent(new Event('input', { bubbles: true }));
    };
    rename(' morning ');
    await vi.waitFor(() => expect(button('Save').disabled).toBe(true));
    rename(' After dinner ');
    await vi.waitFor(() => expect(button('Save').disabled).toBe(false));
    button('Save').click();
    await vi.waitFor(() =>
      expect(button('After dinner')?.getAttribute('aria-label')).toBe('Start After dinner'),
    );
    expect(sendMessagePromise.mock.calls).toEqual([
      [
        {
          type: 'vacuum_scheduler/save_favorite',
          scheduler_id: 'scheduler-1',
          favorite: {
            name: updated.name,
            steps: previous.steps,
            previous: { id: previous.id, revision: previous.revision },
          },
        },
      ],
    ]);
  } finally {
    card.remove();
  }
});

it('keeps unsaved changes visible if another phone updated the same favorite', async () => {
  const previous = {
    id: 'evening',
    revision: 3,
    name: 'Ввечері',
    steps: [{ room_id: 'room-kitchen', kind: 'vacuum', iterations: 2, suction_level: 1 }],
  };
  const state = { ...mockState, favorites: [previous] };
  const sendMessagePromise = vi
    .fn()
    .mockRejectedValue({
      code: 'favorite_changed',
      message: 'Favorite changed. Reopen it to edit.',
    });
  const card = document.createElement('vacuum-scheduler-card');
  card.setConfig({ type: 'custom:vacuum-scheduler-card' });
  card.hass = {
    language: 'uk',
    connection: {
      sendMessagePromise,
      subscribeMessage: async (cb) => {
        cb([state]);
        return () => {};
      },
    },
  };
  document.body.append(card);
  try {
    const button = (text) =>
      [...card.querySelectorAll('button')].find((item) => item.textContent.trim() === text);
    button('Редагувати').click();
    await vi.waitFor(() =>
      expect(button('Ввечері').getAttribute('aria-label')).toBe('Редагувати «Ввечері»'),
    );
    button('Ввечері').click();
    await vi.waitFor(() => expect(card.querySelector('input')?.value).toBe('Ввечері'));
    const field = card.querySelector('input');
    field.value = 'Вранці';
    field.dispatchEvent(new Event('input', { bubbles: true }));
    button('Зберегти').click();
    await vi.waitFor(() =>
      expect(card.querySelector('[role=alert]')?.textContent).toContain('Сценарій змінився'),
    );
    expect(card.querySelector('input').value).toBe('Вранці');
  } finally {
    card.remove();
  }
});

it('switches cards after setConfig without letting stale events retarget commands', async () => {
  const card = document.createElement('vacuum-scheduler-card');
  const handlers = [];
  const other = {
    ...mockState,
    scheduler_id: 'other',
    rooms: [{ ...mockState.rooms[0], name: 'Office' }],
  };
  const configure = (id) =>
    card.setConfig({ type: 'custom:vacuum-scheduler-card', selected_scheduler_id: id });
  configure(mockState.scheduler_id);
  card.hass = {
    connection: {
      subscribeMessage: async (cb) => {
        handlers.push(cb);
        cb([mockState, other]);
        return () => {};
      },
      sendMessagePromise: vi.fn(),
    },
  };
  document.body.append(card);
  try {
    expect(card.textContent).toContain('Kitchen');
    configure('other');
    handlers[0]([mockState]);
    await vi.waitFor(() => expect(card.textContent).toContain('Office'));
    expect(card.textContent).not.toContain('Kitchen');
  } finally {
    card.remove();
  }
});
