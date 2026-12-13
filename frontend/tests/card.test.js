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
      water_volume: 0,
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
  vi.stubGlobal(
    'ResizeObserver',
    class {
      observe() {}
      unobserve() {}
      disconnect() {}
    },
  );
  const card = document.createElement('vacuum-scheduler-card');
  const sendMessagePromise = vi.fn().mockResolvedValue(charging);
  card.setConfig({ type: 'custom:vacuum-scheduler-card' });
  card.hass = {
    states: { 'sensor.vacuum_scheduler': { attributes: charging } },
    connection: { sendMessagePromise },
  };
  document.body.append(card);
  try {
    expect(card.textContent).toContain('Waiting for full charge');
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
    vi.unstubAllGlobals();
  }
});
