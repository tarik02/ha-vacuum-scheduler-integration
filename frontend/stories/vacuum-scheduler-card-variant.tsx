import { Language } from '../src/i18n';
import { useCallback, useEffect, useMemo, useState } from 'preact/hooks';
import VacuumSchedulerCardContent from '../src/sections/VacuumSchedulerCardContent';
import {
  normalizeVacuumSchedulerCardConfig,
  type VacuumSchedulerCardConfig,
} from '../src/card-config';
import { VacuumSchedulerCardSettings } from '../src/vacuum-scheduler-card-settings';
import { STORY_ID, type StoryFixture } from './fixtures/vacuum-scheduler-card.fixtures';

interface StoryShellDimension {
  ['--story-card-width']: string;
  ['--story-settings-width']: string;
}

interface VacuumSchedulerCardVariantProps {
  fixture: StoryFixture;
}

const VacuumSchedulerCardVariant = ({ fixture }: VacuumSchedulerCardVariantProps) => {
  const mode = fixture.storyMode ?? 'card';
  const hideHeader = fixture.hideHeader === true;

  const baseConfig = useMemo(
    () => normalizeVacuumSchedulerCardConfig(fixture.config),
    [fixture.config],
  );
  const [storyConfig, setStoryConfig] = useState(baseConfig);

  useEffect(() => {
    setStoryConfig(baseConfig);
  }, [baseConfig]);

  const config = useMemo(() => normalizeVacuumSchedulerCardConfig(storyConfig), [storyConfig]);

  const shellStyle = useMemo<StoryShellDimension>(() => {
    const width = `${Math.min(fixture.viewport.width, mode === 'combined' ? Math.floor(fixture.viewport.width / 2) : 500)}px`;
    return {
      '--story-card-width': `min(${width}, calc(100vw - 32px))`,
      '--story-settings-width': `min(${width}, calc(100vw - 32px))`,
    };
  }, [fixture.viewport.width, mode]);

  const handleSettingsConfigChange = useCallback((nextConfig: VacuumSchedulerCardConfig) => {
    setStoryConfig(normalizeVacuumSchedulerCardConfig(nextConfig));
  }, []);

  const settingsPanel = (
    <VacuumSchedulerCardSettings config={config} onConfigChanged={handleSettingsConfigChange} />
  );

  const cardView = (
    <VacuumSchedulerCardContent
      config={config}
      previewExpandedRoomIds={fixture.preview?.expandedRoomIds}
      previewSelectedRoomIds={fixture.preview?.selectedRoomIds}
    />
  );

  return (
    <Language.Provider value={fixture.language ?? 'en'}>
      <section
        className="ha-vacuum-scheduler-preview-stage"
        data-story-shell
        data-story-id={STORY_ID}
        data-story-stage
        data-story-hide-header={hideHeader ? 'true' : undefined}
        data-variant-id={fixture.id}
        style={shellStyle}
      >
        {mode === 'settings' ? (
          <ha-card
            className="ha-vacuum-scheduler-story-shell ha-vacuum-scheduler-story-shell--settings"
            data-story-shell
          >
            {settingsPanel}
          </ha-card>
        ) : mode === 'combined' ? (
          <div className="ha-vacuum-scheduler-combined-stage">
            <ha-card
              className="ha-vacuum-scheduler-story-shell ha-vacuum-scheduler-story-shell--settings"
              data-story-shell
            >
              {settingsPanel}
            </ha-card>
            <ha-card
              className="ha-vacuum-scheduler-story-shell ha-vacuum-scheduler-story-shell--card"
              data-story-shell
            >
              {cardView}
            </ha-card>
          </div>
        ) : (
          <ha-card
            className="ha-vacuum-scheduler-story-shell ha-vacuum-scheduler-story-shell--card"
            data-story-shell
          >
            {cardView}
          </ha-card>
        )}
      </section>
    </Language.Provider>
  );
};

export default VacuumSchedulerCardVariant;
