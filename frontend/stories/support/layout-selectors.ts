export const layoutSelectors = [
  'card-root',
  'header',
  'notice-issue',
  'current-run',
  'mop-strategy-section',
  'schedule-section',
  'rooms-section',
] as const;

export const requiredLayoutSelectors = ['card-root', 'header'] as const;
