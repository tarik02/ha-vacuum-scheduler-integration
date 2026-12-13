// @vitest-environment jsdom

import { beforeEach, describe, expect, it, vi } from 'vitest';

describe('@my-custom-cards/vacuum-scheduler-card index', () => {
  beforeEach(() => {
    window.customCards = [];
    vi.resetModules();
  });

  it('registers the custom element and Home Assistant metadata', async () => {
    const { CARD_TAG_NAME, CARD_TYPE } = await import('./index');

    expect(CARD_TYPE).toBe('custom:vacuum-scheduler-card');
    expect(customElements.get(CARD_TAG_NAME)).toBeDefined();
    expect(
      window.customCards?.find((entry: Record<string, unknown>) => entry.type === CARD_TAG_NAME),
    ).toMatchObject({
      name: 'Vacuum Scheduler Card',
      type: CARD_TAG_NAME,
    });
  });
});
