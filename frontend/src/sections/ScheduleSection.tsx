import { useTranslate } from '../i18n';
import type { FocusEvent } from 'react';
import { useCallback, useEffect, useState } from 'preact/hooks';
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
  useVacuumSchedulerCardStore,
  useVacuumSchedulerCardStoreSelector,
} from '../state/vacuum-scheduler-store';
import {
  scheduleItemDays,
  scheduleTimePart,
  WEEKDAYS,
} from '../vacuum-scheduler-card-view-helpers';
import type { VacuumSchedulerScheduleItem } from '../domain';
import SegmentedControl from '../components/SegmentedControl';
import Switch from '../components/Switch';
import Tooltip from '../components/Tooltip';

interface SortableScheduleItemProps {
  item: VacuumSchedulerScheduleItem;
  busy: boolean;
  onToggleDay: (id: string, day: string) => void;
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
  const selectedDays = scheduleItemDays(item);

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const onDaysChange = (nextDays: string | string[]) => {
    if (!Array.isArray(nextDays)) return;
    const changedDay =
      WEEKDAYS.map(([day]) => day).find(
        (day) => selectedDays.includes(day) !== nextDays.includes(day),
      ) ?? null;
    if (changedDay !== null) {
      onToggleDay(item.id, changedDay);
    }
  };

  return (
    <li
      ref={setNodeRef}
      style={style}
      {...attributes}
      className="ha-vacuum-scheduler-schedule-item"
      aria-label={`${t('Reorder schedule')} ${item.id}`}
      role="listitem"
    >
      <button
        className="ha-vacuum-scheduler-drag-handle"
        ref={setActivatorNodeRef}
        {...listeners}
        type="button"
        aria-label={t('Reorder schedule')}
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

      <div
        className="ha-vacuum-scheduler-schedule-time"
        role="group"
        aria-label={t('Schedule time')}
      >
        <input
          aria-label={t('Schedule hour')}
          disabled={busy}
          inputMode="numeric"
          maxLength={2}
          pattern="[0-9]*"
          type="text"
          value={scheduleTimePart(item.time, 'hour')}
          onFocus={onFocusSelect}
          onChange={(event) => onTimeChange(item.id, 'hour', event.currentTarget.value)}
        />
        <span>:</span>
        <input
          aria-label={t('Schedule minute')}
          disabled={busy}
          inputMode="numeric"
          maxLength={2}
          pattern="[0-9]*"
          type="text"
          value={scheduleTimePart(item.time, 'minute')}
          onFocus={onFocusSelect}
          onChange={(event) => onTimeChange(item.id, 'minute', event.currentTarget.value)}
        />
      </div>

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

  const [localItems, setLocalItems] = useState<VacuumSchedulerScheduleItem[]>(items);
  useEffect(() => {
    setLocalItems(items.map((item) => ({ ...item, days: [...item.days] })));
  }, [items]);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  const handleDragEnd = useCallback(
    (event: DragEndEvent) => {
      const { active, over } = event;
      if (over && active.id !== over.id) {
        setLocalItems((prevItems) => {
          const oldIndex = prevItems.findIndex((item) => item.id === active.id);
          const newIndex = prevItems.findIndex((item) => item.id === over.id);
          if (oldIndex === -1 || newIndex === -1 || oldIndex === newIndex) {
            return prevItems;
          }
          const next = [...prevItems];
          const [removed] = next.splice(oldIndex, 1);
          next.splice(newIndex, 0, removed);
          void actions.schedule.reorderSchedule(active.id as string, over.id as string);
          return next;
        });
      }
    },
    [actions],
  );

  const onToggleDay = useCallback(
    (id: string, day: string) => {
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
        {localItems.length === 0 ? (
          <div className="ha-vacuum-scheduler-empty ha-vacuum-scheduler-section-empty">
            <ha-icon icon="mdi:calendar-plus"></ha-icon>
            <strong>{t('No schedule yet')}</strong>
          </div>
        ) : (
          <DndContext
            sensors={sensors}
            collisionDetection={closestCenter}
            onDragEnd={handleDragEnd}
          >
            <SortableContext
              items={localItems.map((item) => item.id)}
              strategy={verticalListSortingStrategy}
            >
              <ul
                className="ha-vacuum-scheduler-schedule-rows"
                role="list"
                aria-label={t('Schedule entries')}
              >
                {localItems.map((item) => (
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
          </DndContext>
        )}
      </div>
    </section>
  );
};

export default ScheduleSection;
