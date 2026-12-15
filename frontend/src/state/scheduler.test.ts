import bedroom from '../../../tests/fixtures/bedroom.json';
import { expect, it, vi } from 'vitest';
import { HomeAssistantSchedulerBackend } from './backends/home-assistant-scheduler-backend';
import { createVacuumSchedulerCardStore } from './vacuum-scheduler-store';
import { normalizeVacuumSchedulerCardConfig, CARD_TYPE } from '../card-config';

const state = {
  scheduler_id: 'A',
  scheduler_name: 'Bedroom',
  vacuum_entity: 'vacuum.a',
  enabled: true,
  active_run: null,
  room_order: [],
  rooms: [],
  due_room_ids: [],
  mop_after_vacuum_strategy: 'per_room',
  schedule: [{ days: ['monday'], id: 'am', enabled: true, time: '08:15' }],
};
function setup(selected = 'A') {
  const sendMessagePromise = vi
    .fn<(command: Record<string, unknown>) => Promise<unknown>>()
    .mockResolvedValue(state);
  let publish = (_data: unknown) => {};
  const hass = {
    connection: {
      sendMessagePromise,
      subscribeMessage: async (cb: (data: unknown) => void) => {
        publish = cb;
        cb([state]);
        return () => {};
      },
    },
  };
  const backend = new HomeAssistantSchedulerBackend(
    hass,
    normalizeVacuumSchedulerCardConfig({ type: CARD_TYPE, selected_scheduler_id: selected }),
  );
  const store = createVacuumSchedulerCardStore(backend);
  store.subscribe(() => {});
  return {
    store,
    sendMessagePromise,
    refresh: () => {
      backend.updateHass({ ...hass });
      publish([state]);
    },
    publish: (data: unknown) => publish(data),
  };
}
it('saves the edited time component without changing the other one', async () => {
  const { store, sendMessagePromise } = setup();
  await store.actions.schedule.updateScheduleTimePart('am', 'hour', '07');
  await store.actions.schedule.updateScheduleTimePart('am', 'minute', '45');
  expect(sendMessagePromise.mock.calls).toMatchObject([
    [{ config: { schedule: [{ time: '07:15' }] } }],
    [{ config: { schedule: [{ time: '08:45' }] } }],
  ]);
});
it('does not send commands to another vacuum while the configured entry is missing', async () => {
  const { store, sendMessagePromise, publish } = setup('B');
  await store.actions.dismissToday();
  expect(sendMessagePromise).not.toHaveBeenCalled();
  publish([state, { ...state, scheduler_id: 'B' }]);
  expect(store.getSnapshot().schedulerState?.scheduler_id).toBe('B');
});
it('retains the pending lock and then the failure across state pushes', async () => {
  const { store, sendMessagePromise, refresh } = setup();
  sendMessagePromise.mockRejectedValueOnce({
    code: 'favorite_changed',
    message: 'Favorite changed. Reopen it to edit.',
  });
  const result = store.actions.dismissToday();
  refresh();
  expect(store.getSnapshot().loading).toBe(true);
  await result;
  refresh();
  expect(store.getSnapshot().errorMessage).toBe('favorite_changed');
});

it('accepts a live dashboard payload, rejects invalid data and recovers on the next event', () => {
  const { store, publish } = setup('robot');
  publish([bedroom]);
  expect(store.getSnapshot().schedulerState?.rooms[0].name).toBe('Bedroom');
  publish([{ ...bedroom, rooms: null }]);
  expect(store.getSnapshot().connectionError).toBe('invalid_state');
  expect(store.getSnapshot().schedulerState).toBeUndefined();
  publish([bedroom]);
  expect(store.getSnapshot().schedulerState?.schedule[0].time).toBe('07:45');
  expect(store.getSnapshot().connectionError).toBeUndefined();
});

it('ignores a late event after disposal and releases an asynchronously installed subscription', async () => {
  let resolveSubscription: (unsubscribe: () => void) => void;
  const deferred = new Promise<() => void>((resolve) => {
    resolveSubscription = resolve;
  });
  const unsubscribe = vi.fn<() => void>();
  let push: (data: unknown) => void = () => {};
  const backend = new HomeAssistantSchedulerBackend(
    {
      connection: {
        sendMessagePromise: vi.fn<(message: Record<string, unknown>) => Promise<unknown>>(),
        subscribeMessage: (callback) => {
          push = callback;
          return deferred;
        },
      },
    },
    normalizeVacuumSchedulerCardConfig({ type: CARD_TYPE }),
  );
  const store = createVacuumSchedulerCardStore(backend);
  store.dispose();
  push([state]);
  resolveSubscription!(unsubscribe);
  await deferred;
  expect(backend.getState().schedulerState).toBeUndefined();
  expect(unsubscribe).toHaveBeenCalledOnce();
});
