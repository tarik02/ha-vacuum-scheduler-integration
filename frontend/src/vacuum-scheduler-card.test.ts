// @vitest-environment jsdom

import { describe, expect, it } from 'vitest';

import { CARD_TYPE, assertVacuumSchedulerCardConfig } from './card-config';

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
});
