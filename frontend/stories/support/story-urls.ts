import { STORY_ID, type StoryFixture } from '../fixtures/vacuum-scheduler-card.fixtures.ts';
import type { StoryTheme } from './story-themes.ts';

export function buildStoryUrl(fixture: StoryFixture, theme: StoryTheme = 'light'): string {
  return `/iframe.html?id=${encodeURIComponent(`${STORY_ID}--${fixture.id}`)}&globals=${encodeURIComponent(`theme:${theme}`)}`;
}
