import { useTranslate } from './i18n';
import { useCallback, useEffect, useMemo, useState } from 'preact/hooks';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core';
import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
  useSortable,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import {
  CARD_TYPE,
  FEATURE_LABELS,
  normalizeVacuumSchedulerCardConfig,
  type VacuumSchedulerCardConfig,
  type VacuumSchedulerCardFeatureItem,
} from './card-config';
import type { VacuumSchedulerSummary } from './domain';
import type { HomeAssistantWithConnection } from './ha-client';
import Select, { type SelectOption } from './components/Select';
import Switch from './components/Switch';
import TextInput from './components/TextInput';

interface VacuumSchedulerCardSettingsProps {
  config: VacuumSchedulerCardConfig;
  hass?: HomeAssistantWithConnection;
  onConfigChanged: (config: VacuumSchedulerCardConfig) => void;
}

interface SortableFeatureItemProps {
  feature: VacuumSchedulerCardFeatureItem;
  onToggle: (feature: VacuumSchedulerCardFeatureItem, visible: boolean) => void;
}

const collectSchedulerSummaries = (
  hass: HomeAssistantWithConnection | undefined,
): VacuumSchedulerSummary[] => {
  const summariesById = new Map<string, VacuumSchedulerSummary>();
  const rawStates = hass?.states;
  const rawEntities = hass?.entities;

  for (const [entityId, entity] of Object.entries(rawEntities ?? {})) {
    if (entity?.platform !== 'vacuum_scheduler') {
      continue;
    }
    const stateValue = rawStates?.[entity.entity_id ?? entityId];
    const attributes =
      stateValue && typeof stateValue === 'object'
        ? (stateValue as { attributes?: Record<string, unknown> }).attributes
        : undefined;
    const schedulerId =
      attributes && typeof attributes.scheduler_id === 'string'
        ? attributes.scheduler_id
        : (entity.entity_id ?? entityId);
    if (summariesById.has(schedulerId)) {
      continue;
    }
    const vacuumEntity =
      attributes && typeof attributes.vacuum_entity === 'string' ? attributes.vacuum_entity : '';
    summariesById.set(schedulerId, {
      entity_id: entity.entity_id ?? entityId,
      scheduler_id: schedulerId,
      title:
        (attributes && typeof attributes.scheduler_name === 'string'
          ? attributes.scheduler_name
          : entity.name) ?? schedulerId,
      vacuum_entity: vacuumEntity,
    });
  }

  for (const [entityId, stateValue] of Object.entries(rawStates ?? {})) {
    if (!stateValue || typeof stateValue !== 'object') {
      continue;
    }
    const attributes = (stateValue as { attributes?: Record<string, unknown> }).attributes;
    if (!attributes || typeof attributes !== 'object') {
      continue;
    }

    const schedulerId = typeof attributes.scheduler_id === 'string' ? attributes.scheduler_id : '';
    const vacuumEntity =
      typeof attributes.vacuum_entity === 'string' ? attributes.vacuum_entity : '';
    if (!schedulerId || !vacuumEntity || summariesById.has(schedulerId)) {
      continue;
    }

    summariesById.set(schedulerId, {
      entity_id: entityId,
      scheduler_id: schedulerId,
      title:
        typeof attributes.scheduler_name === 'string' ? attributes.scheduler_name : schedulerId,
      vacuum_entity: vacuumEntity,
    });
  }

  return [...summariesById.values()].sort((a, b) => a.title.localeCompare(b.title));
};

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

const SortableFeatureItem = ({ feature, onToggle }: SortableFeatureItemProps) => {
  const t = useTranslate();
  const { attributes, listeners, setActivatorNodeRef, setNodeRef, transform, transition } =
    useSortable({ id: feature.id });
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <li
      ref={setNodeRef}
      style={style}
      className="ha-vacuum-scheduler-card-editor-feature"
      role="listitem"
    >
      <button
        aria-label={`${t('Reorder')} ${t(FEATURE_LABELS[feature.id])}`}
        className="ha-vacuum-scheduler-drag-handle ha-vacuum-scheduler-card-editor-feature-handle"
        ref={setActivatorNodeRef}
        type="button"
        {...attributes}
        {...listeners}
      >
        <span aria-hidden="true" className="ha-vacuum-scheduler-card-editor-drag-bars"></span>
      </button>

      <span className="ha-vacuum-scheduler-card-editor-feature-title">
        {t(FEATURE_LABELS[feature.id])}
      </span>

      <Switch
        ariaLabel={`${t(FEATURE_LABELS[feature.id])} · ${t('enabled')}`}
        checked={feature.visible}
        className="ha-vacuum-scheduler-card-editor-feature-switch"
        onChange={(checked) => onToggle(feature, checked)}
      />
    </li>
  );
};

export const VacuumSchedulerCardSettings = ({
  config,
  hass,
  onConfigChanged,
}: VacuumSchedulerCardSettingsProps) => {
  const t = useTranslate();
  const normalizedConfig = useMemo(() => normalizeVacuumSchedulerCardConfig(config), [config]);
  const schedulerSummaries = useMemo(() => collectSchedulerSummaries(hass), [hass]);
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
          ? `${summary.title} (${summary.vacuum_entity})`
          : summary.title,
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
  const [localFeatureLayout, setLocalFeatureLayout] = useState(
    normalizedConfig.feature_layout.map((feature) => ({ ...feature })),
  );

  useEffect(() => {
    setLocalFeatureLayout(normalizedConfig.feature_layout.map((feature) => ({ ...feature })));
  }, [normalizedConfig.feature_layout]);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  const updateConfig = useCallback(
    (patch: Partial<VacuumSchedulerCardConfig>) => {
      onConfigChanged(compactVacuumSchedulerCardConfig({ ...config, ...patch, type: CARD_TYPE }));
    },
    [config, onConfigChanged],
  );

  const saveFeatureLayout = useCallback(
    (featureLayout: VacuumSchedulerCardFeatureItem[]) => {
      updateConfig({
        feature_layout: featureLayout.map((feature) => ({ ...feature })),
      });
    },
    [updateConfig],
  );

  const handleTitleChange = useCallback(
    (value: string) => {
      value = value.trim();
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

  const handleFeatureToggle = useCallback(
    (feature: VacuumSchedulerCardFeatureItem, visible: boolean) => {
      setLocalFeatureLayout((prevLayout) => {
        const nextLayout = prevLayout.map((item) =>
          item.id === feature.id ? { ...item, visible } : item,
        );
        saveFeatureLayout(nextLayout);
        return nextLayout;
      });
    },
    [saveFeatureLayout],
  );

  const handleDragEnd = useCallback(
    (event: DragEndEvent) => {
      const { active, over } = event;
      if (!over || active.id === over.id) {
        return;
      }

      setLocalFeatureLayout((prevLayout) => {
        const oldIndex = prevLayout.findIndex((feature) => feature.id === active.id);
        const newIndex = prevLayout.findIndex((feature) => feature.id === over.id);
        if (oldIndex === -1 || newIndex === -1 || oldIndex === newIndex) {
          return prevLayout;
        }

        const nextLayout = [...prevLayout];
        const [removed] = nextLayout.splice(oldIndex, 1);
        nextLayout.splice(newIndex, 0, removed);
        saveFeatureLayout(nextLayout);
        return nextLayout;
      });
    },
    [saveFeatureLayout],
  );

  const featureIds = localFeatureLayout.map((feature) => feature.id);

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

      <section className="ha-vacuum-scheduler-card-editor-features">
        <h3>{t('Features')}</h3>
        <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
          <SortableContext items={featureIds} strategy={verticalListSortingStrategy}>
            <ul
              className="ha-vacuum-scheduler-card-editor-feature-list"
              role="list"
              aria-label={t('Card feature layout')}
            >
              {localFeatureLayout.map((feature) => (
                <SortableFeatureItem
                  key={feature.id}
                  feature={feature}
                  onToggle={handleFeatureToggle}
                />
              ))}
            </ul>
          </SortableContext>
        </DndContext>
      </section>
    </div>
  );
};
