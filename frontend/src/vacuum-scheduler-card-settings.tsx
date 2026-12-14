import { useTranslate } from './i18n';
import { useCallback, useMemo, useEffect, useState } from 'preact/hooks';
import {
  CARD_TYPE,
  normalizeVacuumSchedulerCardConfig,
  type VacuumSchedulerCardConfig,
} from './card-config';
import { subscribeSchedulers, type HomeAssistantWithConnection } from './ha-client';
import type { VacuumSchedulerState } from './domain';
import Select, { type SelectOption } from './components/Select';
import TextInput from './components/TextInput';

interface VacuumSchedulerCardSettingsProps {
  config: VacuumSchedulerCardConfig;
  hass?: HomeAssistantWithConnection;
  onConfigChanged: (config: VacuumSchedulerCardConfig) => void;
}

export const compactVacuumSchedulerCardConfig = (
  config: VacuumSchedulerCardConfig,
): VacuumSchedulerCardConfig => {
  const next: VacuumSchedulerCardConfig = { ...config, type: CARD_TYPE };
  if (
    next.title === undefined ||
    (typeof next.title === 'string' && next.title.trim().length === 0)
  ) {
    delete next.title;
  }
  if (
    next.selected_scheduler_id === undefined ||
    (typeof next.selected_scheduler_id === 'string' &&
      next.selected_scheduler_id.trim().length === 0)
  ) {
    delete next.selected_scheduler_id;
  }
  return next;
};

export const VacuumSchedulerCardSettings = ({
  config,
  hass,
  onConfigChanged,
}: VacuumSchedulerCardSettingsProps) => {
  const t = useTranslate();
  const normalizedConfig = useMemo(() => normalizeVacuumSchedulerCardConfig(config), [config]);
  const [schedulerSummaries, setSummaries] = useState<VacuumSchedulerState[]>([]);
  const connection = hass?.connection;
  useEffect(() => subscribeSchedulers({ connection }, setSummaries), [connection]);
  const schedulerOptions = useMemo<ReadonlyArray<SelectOption<string>>>(() => {
    const options: SelectOption<string>[] = [
      {
        label: t('Auto-select'),
        value: '',
      },
    ];
    options.push(
      ...schedulerSummaries.map((summary) => ({
        label: summary.vacuum_entity
          ? `${summary.scheduler_name ?? summary.scheduler_id} (${summary.vacuum_entity})`
          : (summary.scheduler_name ?? summary.scheduler_id),
        value: summary.scheduler_id,
      })),
    );
    if (
      normalizedConfig.selected_scheduler_id &&
      !schedulerSummaries.some(
        (summary) => summary.scheduler_id === normalizedConfig.selected_scheduler_id,
      )
    ) {
      options.push({
        label: normalizedConfig.selected_scheduler_id,
        value: normalizedConfig.selected_scheduler_id,
      });
    }
    return options;
  }, [normalizedConfig.selected_scheduler_id, schedulerSummaries, t]);
  const updateConfig = useCallback(
    (patch: Partial<VacuumSchedulerCardConfig>) => {
      onConfigChanged(compactVacuumSchedulerCardConfig({ ...config, ...patch, type: CARD_TYPE }));
    },
    [config, onConfigChanged],
  );

  const handleTitleChange = useCallback(
    (value: string) => {
      updateConfig({ title: value.length > 0 ? value : undefined });
    },
    [updateConfig],
  );

  const handleSchedulerChange = useCallback(
    (value: string) => {
      updateConfig({ selected_scheduler_id: value.length > 0 ? value : undefined });
    },
    [updateConfig],
  );

  return (
    <div className="ha-vacuum-scheduler-card-editor">
      <label className="ha-vacuum-scheduler-card-editor-field">
        <span className="ha-vacuum-scheduler-ui-text-label">{t('Title')}</span>
        <TextInput
          onChange={handleTitleChange}
          placeholder={t('Vacuum Scheduler')}
          value={normalizedConfig.title ?? ''}
        />
      </label>

      <Select
        className="ha-vacuum-scheduler-card-editor-field"
        label={t('Integration')}
        onChange={handleSchedulerChange}
        options={schedulerOptions}
        value={normalizedConfig.selected_scheduler_id ?? ''}
      />
    </div>
  );
};
