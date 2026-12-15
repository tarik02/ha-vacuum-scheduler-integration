export const storyThemes = ['light', 'dark'] as const;

export type StoryTheme = (typeof storyThemes)[number];

export function isStoryTheme(value: string | null): value is StoryTheme {
  return value === 'light' || value === 'dark';
}
