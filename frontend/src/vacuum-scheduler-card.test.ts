// @vitest-environment jsdom

import { describe, expect, it, vi } from 'vitest';

import { CARD_TYPE, assertVacuumSchedulerCardConfig } from './card-config';
import { fetchSchedulerState, sendSchedulerCommand } from './ha-client';
import { VacuumSchedulerCard } from './vacuum-scheduler-card';

describe('VacuumSchedulerCard', () => {
  it('validates config', () => {
    expect(() => assertVacuumSchedulerCardConfig({ type: CARD_TYPE })).not.toThrow();
    expect(() => assertVacuumSchedulerCardConfig({ type: 'custom:wrong' })).toThrow(
      `Card type must be "${CARD_TYPE}".`,
    );
    expect(() => assertVacuumSchedulerCardConfig({ type: CARD_TYPE, title: '' })).toThrow(
      'title must be a non-empty string.',
    );
  });

  it('stores a frozen config on the custom element wrapper', () => {
    const tagName = 'vacuum-scheduler-card-test-wrapper';
    if (!customElements.get(tagName)) {
      customElements.define(tagName, VacuumSchedulerCard);
    }
    const element = document.createElement(tagName) as VacuumSchedulerCard;
    element.setConfig({ type: CARD_TYPE, title: 'Robot' });

    expect(element.config).toEqual({ type: CARD_TYPE, title: 'Robot' });
    expect(Object.isFrozen(element.config)).toBe(true);
  });

  it('fetches state over the Home Assistant websocket connection', async () => {
    const sendMessagePromise = vi.fn().mockResolvedValue({ enabled: true, rooms: [] });
    const state = await fetchSchedulerState({
      connection: { sendMessagePromise },
      states: {},
    });

    expect(state).toEqual({ enabled: true, rooms: [] });
    expect(sendMessagePromise).toHaveBeenCalledWith({ type: 'vacuum_scheduler/get_state' });
  });

  it('sends scheduler commands over the websocket connection', async () => {
    const sendMessagePromise = vi.fn().mockResolvedValue({ started: true });
    const result = await sendSchedulerCommand<{ started: boolean }>(
      {
        connection: { sendMessagePromise },
        states: {},
      },
      { type: 'vacuum_scheduler/clean_due' },
    );

    expect(result.started).toBe(true);
    expect(sendMessagePromise).toHaveBeenCalledWith({ type: 'vacuum_scheduler/clean_due' });
  });
});
