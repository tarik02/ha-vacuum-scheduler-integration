import { useTranslate } from '../i18n';
import type { FocusEvent } from 'react';
import { useCallback, useState } from 'preact/hooks';
import { SortableList } from '../components/SortableList';
import type { DragEndEvent } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy, useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import {
  useVacuumSchedulerCardStore,
  useVacuumSchedulerCardStoreSelector,
} from '../state/vacuum-scheduler-store';
import { scheduleTimePart, WEEKDAYS } from '../vacuum-scheduler-card-view-helpers';
import type { VacuumSchedulerScheduleItem } from '../domain';
import SegmentedControl from '../components/SegmentedControl';
import Switch from '../components/Switch';
import Tooltip from '../components/Tooltip';

interface SortableScheduleItemProps {
  item: VacuumSchedulerScheduleItem;
  busy: boolean;
  onToggleDay: (id: string, day: VacuumSchedulerScheduleItem['days'][number]) => void;
  onToggleEnabled: (id: string, checked: boolean) => void;
  onTimeChange: (id: string, part: 'hour' | 'minute', value: string) => void;
  onRemove: (id: string) => void;
  onFocusSelect: (event: FocusEvent<HTMLInputElement>) => void;
}

const SortableScheduleItem = ({
  item,
  busy,
  onToggleDay,
  onToggleEnabled,
  onTimeChange,
  onRemove,
  onFocusSelect,
}: SortableScheduleItemProps) => {
  const t = useTranslate();
  const { attributes, listeners, setActivatorNodeRef, setNodeRef, transform, transition } =
    useSortable({ id: item.id });
  const selectedDays = item.days;
  const [draft, setDraft] = useState<{ part: 'hour' | 'minute'; value: string }>();
  const timeField = (part: 'hour' | 'minute') => {
    const current = scheduleTimePart(item.time, part);
    return {
      value: draft?.part === part ? draft.value : current,
      onChange: (event: React.ChangeEvent<HTMLInputElement>) =>
        setDraft({ part, value: event.currentTarget.value }),
      onKeyDown: (event: React.KeyboardEvent<HTMLInputElement>) => {
        if (event.key === 'Enter') event.currentTarget.blur();
      },
      onBlur: (event: React.FocusEvent<HTMLInputElement>) => {
        const value = event.currentTarget.value;
        setDraft(undefined);
        if (value !== current && /^\d{1,2}$/.test(value)) onTimeChange(item.id, part, value);
      },
    };
  };

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const onDaysChange = (nextDays: string | string[]) => {
    if (!Array.isArray(nextDays) || !nextDays.length) return;
    const changedDay =
      WEEKDAYS.map(([day]) => day).find(
        (day) => selectedDays.includes(day) !== nextDays.includes(day),
      ) ?? null;
    if (changedDay !== null) {
      onToggleDay(item.id, changedDay);
    }
  };

  return (
    <li ref={setNodeRef} style={style} className="ha-vacuum-scheduler-schedule-item">
      <button
        className="ha-vacuum-scheduler-drag-handle"
        ref={setActivatorNodeRef}
        {...attributes}
        {...listeners}
        type="button"
        aria-label={`${t('Reorder schedule')} ${item.time}`}
      >
        <ha-icon icon="mdi:drag"></ha-icon>
      </button>

      <Switch
        ariaLabel={t('Schedule enabled')}
        className="ha-vacuum-scheduler-schedule-enabled"
        disabled={busy}
        checked={item.enabled}
        onChange={(checked) => onToggleEnabled(item.id, checked)}
      />

      <SegmentedControl
        ariaLabel={t('Schedule days')}
        className="ha-vacuum-scheduler-schedule-days"
        disabled={busy}
        multiple
        options={WEEKDAYS.map(([value, label]) => ({
          content: t(label),
          value,
        }))}
        value={selectedDays}
        onChange={onDaysChange}
      />

      <fieldset
        className="ha-vacuum-scheduler-schedule-time"

        aria-label={t('Schedule time')}
      >
        <input
          aria-label={t('Schedule hour')}
          disabled={busy}
          inputMode="numeric"
          maxLength={2}
          pattern="[0-9]*"
          type="text"
          onFocus={onFocusSelect}
          {...timeField('hour')}
        />
        <span>:</span>
        <input
          aria-label={t('Schedule minute')}
          disabled={busy}
          inputMode="numeric"
          maxLength={2}
          pattern="[0-9]*"
          type="text"
          onFocus={onFocusSelect}
          {...timeField('minute')}
        />
      </fieldset>

      <Tooltip content={t('Remove schedule')}>
        <button
          className="ha-vacuum-scheduler-delete-btn"
          disabled={busy}
          aria-label={t('Remove schedule')}
          type="button"
          onClick={() => onRemove(item.id)}
        >
          <ha-icon icon="mdi:delete"></ha-icon>
        </button>
      </Tooltip>
    </li>
  );
};

interface ScheduleSectionProps {
  readonly showHeading?: boolean;
}

const ScheduleSection = ({ showHeading = true }: ScheduleSectionProps) => {
  const t = useTranslate();
  const { actions } = useVacuumSchedulerCardStore();
  const items = useVacuumSchedulerCardStoreSelector(
    (state) => state.schedulerState?.schedule ?? [],
  );
  const busy = useVacuumSchedulerCardStoreSelector((state) => state.loading);

  const handleDragEnd = ({ active, over }: DragEndEvent) => {
    if (!busy && over && active.id !== over.id) {
      void actions.schedule.reorderSchedule(String(active.id), String(over.id));
    }
  };

  const onToggleDay = useCallback(
    (id: string, day: VacuumSchedulerScheduleItem['days'][number]) => {
      void actions.schedule.toggleScheduleDay(id, day);
    },
    [actions],
  );

  const onToggleEnabled = useCallback(
    (id: string, checked: boolean) => {
      void actions.schedule.updateScheduleEnabled(id, checked);
    },
    [actions],
  );

  const onTimeChange = useCallback(
    (id: string, part: 'hour' | 'minute', value: string) => {
      void actions.schedule.updateScheduleTimePart(id, part, value);
    },
    [actions],
  );

  const onRemove = useCallback(
    (id: string) => {
      void actions.schedule.removeSchedule(id);
    },
    [actions],
  );

  const onFocusSelect = useCallback((event: FocusEvent<HTMLInputElement>) => {
    event.currentTarget.select();
  }, []);

  return (
    <section data-layout-id="schedule-section">
      {showHeading ? (
        <div className="ha-vacuum-scheduler-section-head">
          <h3>{t('Schedule')}</h3>
          <Tooltip content={t('Add schedule')}>
            <button
              className="ha-vacuum-scheduler-add-btn"
              disabled={busy}
              aria-label={t('Add schedule')}
              type="button"
              onClick={() => void actions.schedule.addSchedule()}
            >
              <ha-icon icon="mdi:plus"></ha-icon>
            </button>
          </Tooltip>
        </div>
      ) : null}

      <div className="ha-vacuum-scheduler-schedule-list">
        {items.length === 0 ? (
          <div className="ha-vacuum-scheduler-empty ha-vacuum-scheduler-section-empty">
            <ha-icon icon="mdi:calendar-plus"></ha-icon>
            <strong>{t('No schedule yet')}</strong>
          </div>
        ) : (
          <SortableList onDragEnd={handleDragEnd}>
            <SortableContext
              items={items.map((item) => item.id)}
              strategy={verticalListSortingStrategy}
            >
              <ul className="ha-vacuum-scheduler-schedule-rows" aria-label={t('Schedule entries')}>
                {items.map((item) => (
                  <SortableScheduleItem
                    key={item.id}
                    item={item}
                    busy={busy}
                    onToggleDay={onToggleDay}
                    onToggleEnabled={onToggleEnabled}
                    onTimeChange={onTimeChange}
                    onRemove={onRemove}
                    onFocusSelect={onFocusSelect}
                  />
                ))}
              </ul>
            </SortableContext>
          </SortableList>
        )}
      </div>
    </section>
  );
};

export default ScheduleSection;
