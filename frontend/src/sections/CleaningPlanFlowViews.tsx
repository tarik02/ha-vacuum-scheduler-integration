import { useTranslate } from '../i18n';
import type { ReactNode } from 'react';
import {
  DndContext,
  KeyboardSensor,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core';
import {
  SortableContext,
  arrayMove,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

import SegmentedControl from '../components/SegmentedControl';
import ViewHeader from '../components/ViewHeader';
import type { VacuumSchedulerPlanStep, VacuumSchedulerRoom } from '../domain';
import {
  REPEAT_OPTIONS,
  SUCTION_OPTIONS,
  WATER_OPTIONS,
  cleaningStepSummary,
  mopPassNumber,
} from '../vacuum-scheduler-card-view-helpers';

export interface CleaningPlanDraftEntry {
  readonly draftId: string;
  readonly step: VacuumSchedulerPlanStep;
}

interface SortableSelectedRoomRowProps {
  readonly onRemove: () => void;
  readonly position: number;
  readonly room: VacuumSchedulerRoom;
}

const SortableSelectedRoomRow = ({ onRemove, position, room }: SortableSelectedRoomRowProps) => {
  const t = useTranslate();
  const { attributes, listeners, setActivatorNodeRef, setNodeRef, transform, transition } =
    useSortable({ id: room.id });
  const cleaningLabel = [
    room.cleaning_mode !== 'mop' && `${t('Vacuum')} ×${room.repeats}`,
    room.cleaning_mode !== 'vacuum' && `${t('Mop')} ×${room.mop_passes}`,
  ]
    .filter(Boolean)
    .join(' · ');
  return (
    <div
      ref={setNodeRef}
      aria-label={`${room.name} · ${t('Cleaning order')} ${position}`}
      className="ha-vacuum-scheduler-timeline-item ha-vacuum-scheduler-selected-room-row"
      role="listitem"
      style={{ transform: CSS.Transform.toString(transform), transition }}
    >
      <button
        ref={setActivatorNodeRef}
        aria-label={`${t('Reorder')} ${room.name}`}
        className="ha-vacuum-scheduler-drag-handle ha-vacuum-scheduler-sort-handle"
        type="button"
        {...attributes}
        {...listeners}
      >
        <ha-icon icon="mdi:drag"></ha-icon>
      </button>
      <div className="ha-vacuum-scheduler-timeline-copy">
        <strong>{room.name}</strong>
        <span>{cleaningLabel}</span>
      </div>
      <button
        aria-label={t('Remove {name} from cleaning order', { name: room.name })}
        className="ha-vacuum-scheduler-icon-button ha-vacuum-scheduler-touch-button"
        type="button"
        onClick={onRemove}
      >
        <ha-icon icon="mdi:close"></ha-icon>
      </button>
    </div>
  );
};

interface RoomPickerViewProps {
  readonly busy: boolean;
  readonly excludedRoomIds?: readonly string[];
  readonly notice?: ReactNode;
  readonly onBack: () => void;
  readonly onReview: () => void;
  readonly onSelectedRoomIdsChange: (roomIds: string[]) => void;
  readonly rooms: readonly VacuumSchedulerRoom[];
  readonly selectedRoomIds: readonly string[];
  readonly title: string;
}

export const RoomPickerView = ({
  busy,
  excludedRoomIds = [],
  notice,
  onBack,
  onReview,
  onSelectedRoomIdsChange,
  rooms,
  selectedRoomIds,
  title,
}: RoomPickerViewProps) => {
  const t = useTranslate();
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );
  const roomsById = new Map(rooms.map((room) => [room.id, room]));
  const selectedRooms = selectedRoomIds.flatMap((roomId) => {
    const room = roomsById.get(roomId);
    return room ? [room] : [];
  });
  const availableRooms = rooms.filter(
    (room) => !selectedRoomIds.includes(room.id) && !excludedRoomIds.includes(room.id),
  );

  return (
    <div className="ha-vacuum-scheduler-view-frame">
      <ViewHeader
        actions={
          availableRooms.length > 0 ? (
            <button
              className="ha-vacuum-scheduler-action-button"
              disabled={busy}
              type="button"
              onClick={() =>
                onSelectedRoomIdsChange([
                  ...selectedRoomIds,
                  ...availableRooms.map((room) => room.id),
                ])
              }
            >
              {t('Add all')}
            </button>
          ) : selectedRooms.length > 0 ? (
            <button
              className="ha-vacuum-scheduler-action-button"
              disabled={busy}
              type="button"
              onClick={() => onSelectedRoomIdsChange([])}
            >
              {t('Clear')}
            </button>
          ) : undefined
        }
        onBack={onBack}
        title={title}
      />
      <div className="ha-vacuum-scheduler-view-scroll">
        {notice}
        {selectedRooms.length > 0 ? (
          <section className="ha-vacuum-scheduler-picker-section">
            <div className="ha-vacuum-scheduler-section-head">
              <h3>{t('Cleaning order')}</h3>
            </div>
            <DndContext
              collisionDetection={closestCenter}
              sensors={sensors}
              onDragEnd={(event: DragEndEvent) => {
                if (!event.over || event.active.id === event.over.id) {
                  return;
                }
                const oldIndex = selectedRoomIds.findIndex((roomId) => roomId === event.active.id);
                const newIndex = selectedRoomIds.findIndex((roomId) => roomId === event.over?.id);
                if (oldIndex !== -1 && newIndex !== -1) {
                  onSelectedRoomIdsChange(arrayMove([...selectedRoomIds], oldIndex, newIndex));
                }
              }}
            >
              <SortableContext items={[...selectedRoomIds]} strategy={verticalListSortingStrategy}>
                <div
                  aria-label={t('Selected rooms in cleaning order')}
                  className="ha-vacuum-scheduler-timeline-list"
                  role="list"
                >
                  {selectedRooms.map((room, index) => (
                    <SortableSelectedRoomRow
                      key={room.id}
                      position={index + 1}
                      room={room}
                      onRemove={() =>
                        onSelectedRoomIdsChange(
                          selectedRoomIds.filter((roomId) => roomId !== room.id),
                        )
                      }
                    />
                  ))}
                </div>
              </SortableContext>
            </DndContext>
          </section>
        ) : null}
        {availableRooms.length > 0 ? (
          <section className="ha-vacuum-scheduler-picker-section">
            <div className="ha-vacuum-scheduler-section-head">
              <h3>{t('Available rooms')}</h3>
            </div>
            <div className="ha-vacuum-scheduler-timeline-list">
              {availableRooms.map((room) => (
                <div
                  className="ha-vacuum-scheduler-timeline-item ha-vacuum-scheduler-available-room-row"
                  key={room.id}
                >
                  <div className="ha-vacuum-scheduler-timeline-main">
                    <ha-icon
                      className="ha-vacuum-scheduler-timeline-icon"
                      icon="mdi:floor-plan"
                    ></ha-icon>
                    <div className="ha-vacuum-scheduler-timeline-copy">
                      <strong>{room.name}</strong>
                      <span>{room.enabled ? t('Automated') : t('Automation off')}</span>
                    </div>
                  </div>
                  <button
                    className="ha-vacuum-scheduler-action-button"
                    type="button"
                    onClick={() => onSelectedRoomIdsChange([...selectedRoomIds, room.id])}
                  >
                    <ha-icon icon="mdi:plus"></ha-icon>
                    {t('Add')}
                  </button>
                </div>
              ))}
            </div>
          </section>
        ) : null}
      </div>
      <div className="ha-vacuum-scheduler-footer-actions ha-vacuum-scheduler-flow-actions">
        <button
          className="ha-vacuum-scheduler-action-button ha-vacuum-scheduler-primary-action"
          disabled={busy || selectedRoomIds.length === 0}
          type="button"
          onClick={onReview}
        >
          {t('Review plan')}
        </button>
      </div>
    </div>
  );
};

interface SortablePlanStepRowProps {
  readonly canAddMopPass: boolean;
  readonly entry: CleaningPlanDraftEntry;
  readonly onAddMopPass: () => void;
  readonly onEdit: () => void;
  readonly onRemove: () => void;
  readonly passNumber: number;
  readonly roomName: string;
}

const SortablePlanStepRow = ({
  canAddMopPass,
  entry,
  onAddMopPass,
  onEdit,
  onRemove,
  passNumber,
  roomName,
}: SortablePlanStepRowProps) => {
  const t = useTranslate();
  const {
    attributes,
    isDragging,
    listeners,
    setActivatorNodeRef,
    setNodeRef,
    transform,
    transition,
  } = useSortable({ id: entry.draftId });
  const label =
    entry.step.kind === 'mop'
      ? `${roomName} ${t('Mop pass')} ${passNumber}`
      : `${roomName} ${t('Vacuum')}`;

  return (
    <div
      ref={setNodeRef}
      aria-label={label}
      className="ha-vacuum-scheduler-timeline-item ha-vacuum-scheduler-plan-step"
      data-dragging={isDragging ? 'true' : undefined}
      role="listitem"
      style={{ transform: CSS.Transform.toString(transform), transition }}
    >
      <button
        ref={setActivatorNodeRef}
        aria-label={`${t('Reorder')} ${label}`}
        className="ha-vacuum-scheduler-drag-handle ha-vacuum-scheduler-sort-handle"
        type="button"
        {...attributes}
        {...listeners}
      >
        <ha-icon icon="mdi:drag"></ha-icon>
      </button>
      <div className="ha-vacuum-scheduler-timeline-main">
        <ha-icon
          className="ha-vacuum-scheduler-timeline-icon"
          icon={entry.step.kind === 'vacuum' ? 'mdi:robot-vacuum' : 'mdi:water'}
        ></ha-icon>
        <div className="ha-vacuum-scheduler-timeline-copy">
          <strong>{roomName}</strong>
          <span>{cleaningStepSummary(entry.step, passNumber, t)}</span>
        </div>
      </div>
      <div className="ha-vacuum-scheduler-timeline-side">
        {canAddMopPass ? (
          <button
            aria-label={
              entry.step.kind === 'vacuum'
                ? t('Add mop pass for {name}', { name: roomName })
                : t('Add another mop pass for {name}', { name: roomName })
            }
            className="ha-vacuum-scheduler-icon-button ha-vacuum-scheduler-touch-button"
            type="button"
            onClick={onAddMopPass}
          >
            <ha-icon icon={entry.step.kind === 'vacuum' ? 'mdi:water' : 'mdi:plus'}></ha-icon>
          </button>
        ) : null}
        <button
          aria-label={`${t('Edit')} ${label}`}
          className="ha-vacuum-scheduler-icon-button ha-vacuum-scheduler-touch-button"
          type="button"
          onClick={onEdit}
        >
          <ha-icon icon="mdi:tune"></ha-icon>
        </button>
        <button
          aria-label={`${t('Remove')} ${label}`}
          className="ha-vacuum-scheduler-icon-button ha-vacuum-scheduler-touch-button"
          type="button"
          onClick={onRemove}
        >
          <ha-icon icon="mdi:close"></ha-icon>
        </button>
      </div>
    </div>
  );
};

interface PlanReviewViewProps {
  readonly favorite?: {
    name: string;
    onChange: (name: string) => void;
    onDelete?: () => void;
    error?: string;
  };
  readonly busy: boolean;
  readonly entries: readonly CleaningPlanDraftEntry[];
  readonly notice?: ReactNode;
  readonly onAddMopPass: (draftId: string) => void;
  readonly onAddRooms: () => void;
  readonly onBack: () => void;
  readonly onEdit: (entry: CleaningPlanDraftEntry) => void;
  readonly onRemove: (draftId: string) => void;
  readonly onReorder: (draftIds: string[]) => void;
  readonly onSubmit: () => void;
  readonly rooms: readonly VacuumSchedulerRoom[];
  readonly submitLabel: string;
  readonly title: string;
}

export const PlanReviewView = ({
  busy,
  entries,
  favorite,
  notice,
  onAddMopPass,
  onAddRooms,
  onBack,
  onEdit,
  onRemove,
  onReorder,
  onSubmit,
  rooms,
  submitLabel,
  title,
}: PlanReviewViewProps) => {
  const t = useTranslate();
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );
  const roomNames = new Map(rooms.map((room) => [room.id, room.name]));
  const cannotSubmit =
    busy ||
    entries.length === 0 ||
    (favorite && (!favorite.name.trim() || Boolean(favorite.error)));
  const steps = entries.map((entry) => entry.step);

  return (
    <div className="ha-vacuum-scheduler-view-frame">
      <ViewHeader
        onBack={onBack}
        title={title}
        actions={
          favorite?.onDelete && (
            <button
              type="button"
              className="ha-vacuum-scheduler-icon-button ha-vacuum-scheduler-touch-button"
              aria-label={t('Delete favorite')}
              disabled={busy}
              onClick={favorite.onDelete}
            >
              <ha-icon icon="mdi:trash-can-outline"></ha-icon>
            </button>
          )
        }
      />
      {favorite && (
        <div className="ha-vacuum-scheduler-favorite">
          <label>
            {t('Favorite name')}
            <input
              type="text"
              maxLength={60}
              value={favorite.name}
              placeholder={t('After dinner')}
              disabled={busy}
              onInput={(event) => favorite.onChange(event.currentTarget.value)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' && !event.nativeEvent.isComposing && !cannotSubmit) {
                  onSubmit();
                }
              }}
            />
          </label>
          {favorite.error ? (
            <p role="alert">{favorite.error}</p>
          ) : (
            <p>{t('Shared with everyone using this scheduler.')}</p>
          )}
        </div>
      )}
      <div className="ha-vacuum-scheduler-view-scroll">
        {notice}
        {entries.length === 0 ? (
          <div className="ha-vacuum-scheduler-compact-empty">
            {t('Plan is empty. Add a room to continue.')}
          </div>
        ) : (
          <DndContext
            collisionDetection={closestCenter}
            sensors={sensors}
            onDragEnd={(event: DragEndEvent) => {
              if (!event.over || event.active.id === event.over.id) {
                return;
              }
              const draftIds = entries.map((entry) => entry.draftId);
              const oldIndex = draftIds.findIndex((draftId) => draftId === event.active.id);
              const newIndex = draftIds.findIndex((draftId) => draftId === event.over?.id);
              if (oldIndex !== -1 && newIndex !== -1) {
                onReorder(arrayMove(draftIds, oldIndex, newIndex));
              }
            }}
          >
            <SortableContext
              items={entries.map((entry) => entry.draftId)}
              strategy={verticalListSortingStrategy}
            >
              <div
                aria-label={t('Cleaning steps')}
                className="ha-vacuum-scheduler-timeline-list"
                role="list"
              >
                {entries.map((entry, index) => {
                  const mopPassCount = entries.filter(
                    (candidate) =>
                      candidate.step.kind === 'mop' &&
                      candidate.step.room_id === entry.step.room_id,
                  ).length;
                  return (
                    <SortablePlanStepRow
                      key={entry.draftId}
                      canAddMopPass={
                        mopPassCount < 2 && (entry.step.kind === 'mop' || mopPassCount === 0)
                      }
                      entry={entry}
                      passNumber={
                        entry.step.kind === 'mop'
                          ? mopPassNumber(steps, index, entry.step.room_id)
                          : 0
                      }
                      roomName={roomNames.get(entry.step.room_id) ?? t('Room unavailable')}
                      onAddMopPass={() => onAddMopPass(entry.draftId)}
                      onEdit={() => onEdit(entry)}
                      onRemove={() => onRemove(entry.draftId)}
                    />
                  );
                })}
              </div>
            </SortableContext>
          </DndContext>
        )}
      </div>
      <div className="ha-vacuum-scheduler-footer-actions ha-vacuum-scheduler-flow-actions">
        <button className="ha-vacuum-scheduler-action-button" type="button" onClick={onAddRooms}>
          <ha-icon icon="mdi:plus"></ha-icon>
          {t('Add rooms')}
        </button>
        <button
          className="ha-vacuum-scheduler-action-button ha-vacuum-scheduler-primary-action"
          disabled={cannotSubmit}
          type="button"
          onClick={onSubmit}
        >
          {favorite && <ha-icon icon="mdi:star-outline"></ha-icon>}
          {submitLabel}
        </button>
      </div>
    </div>
  );
};

interface TaskSettingsViewProps {
  readonly alternative?: VacuumSchedulerPlanStep;
  readonly draft: VacuumSchedulerPlanStep;
  readonly notice?: ReactNode;
  readonly onApply: () => void;
  readonly onBack: () => void;
  readonly onChange: (step: VacuumSchedulerPlanStep) => void;
  readonly roomName: string;
}

export const TaskSettingsView = ({
  alternative,
  draft,
  notice,
  onApply,
  onBack,
  onChange,
  roomName,
}: TaskSettingsViewProps) => {
  const t = useTranslate();
  return (
    <div className="ha-vacuum-scheduler-view-frame">
      <ViewHeader
        onBack={onBack}
        title={`${roomName} · ${draft.kind === 'vacuum' ? t('Vacuum') : t('Mop pass')}`}
      />
      <div className="ha-vacuum-scheduler-view-scroll">
        {notice}
        <div className="ha-vacuum-scheduler-plan-editor">
          {alternative && (
            <div className="ha-vacuum-scheduler-compact-field">
              <span className="ha-vacuum-scheduler-control-label">{t('Mode')}</span>
              <SegmentedControl
                ariaLabel={t('Cleaning mode')}
                value={draft.kind}
                options={[
                  { content: t('Dry'), value: 'vacuum' },
                  { content: t('Wet'), value: 'mop' },
                ]}
                onChange={(value) => {
                  if (value === alternative.kind) onChange(alternative);
                }}
              />
            </div>
          )}
          {draft.kind === 'vacuum' ? (
            <>
              <div className="ha-vacuum-scheduler-compact-field">
                <span className="ha-vacuum-scheduler-control-label">{t('Repeat')}</span>
                <SegmentedControl<string>
                  ariaLabel={t('Vacuum repeat count')}
                  className="ha-vacuum-scheduler-touch-segments"
                  options={REPEAT_OPTIONS.map((value) => ({
                    content: value,
                    value: String(value),
                  }))}
                  value={String(draft.iterations)}
                  onChange={(value) => {
                    if (!Array.isArray(value)) {
                      onChange({ ...draft, iterations: Number(value) });
                    }
                  }}
                />
              </div>
              <div className="ha-vacuum-scheduler-compact-field">
                <span className="ha-vacuum-scheduler-control-label">{t('Suction')}</span>
                <SegmentedControl<string>
                  ariaLabel={t('Vacuum suction')}
                  className="ha-vacuum-scheduler-touch-segments"
                  options={SUCTION_OPTIONS.map((option) => ({
                    content: option.value,
                    title: t(option.label),
                    value: String(option.value),
                  }))}
                  value={String(draft.suction_level)}
                  onChange={(value) => {
                    if (!Array.isArray(value)) {
                      onChange({ ...draft, suction_level: Number(value) });
                    }
                  }}
                />
              </div>
            </>
          ) : (
            <div className="ha-vacuum-scheduler-compact-field">
              <span className="ha-vacuum-scheduler-control-label">{t('Water')}</span>
              <SegmentedControl<string>
                ariaLabel={t('Mop water')}
                className="ha-vacuum-scheduler-touch-segments"
                options={WATER_OPTIONS.map((option) => ({
                  content: option.value,
                  title: t(option.label),
                  value: String(option.value),
                }))}
                value={String(draft.water_volume)}
                onChange={(value) => {
                  if (!Array.isArray(value)) {
                    onChange({ ...draft, water_volume: Number(value) });
                  }
                }}
              />
            </div>
          )}
        </div>
      </div>
      <div className="ha-vacuum-scheduler-footer-actions ha-vacuum-scheduler-flow-actions">
        <button
          className="ha-vacuum-scheduler-action-button ha-vacuum-scheduler-primary-action"
          type="button"
          onClick={onApply}
        >
          {t('Apply')}
        </button>
      </div>
    </div>
  );
};
