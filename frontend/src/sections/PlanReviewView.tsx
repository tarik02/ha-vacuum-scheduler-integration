import { useTranslate } from '../i18n';
import type { ReactNode } from 'react';
import { SortableList } from '../components/SortableList';
import type { DragEndEvent } from '@dnd-kit/core';
import {
  SortableContext,
  arrayMove,
  useSortable,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

import ViewHeader from '../components/ViewHeader';
import type { VacuumSchedulerPlanStep, VacuumSchedulerRoom } from '../domain';
import { cleaningStepSummary, mopPassNumber } from '../vacuum-scheduler-card-view-helpers';
export interface CleaningPlanDraftEntry {
  readonly draftId: string;
  readonly step: VacuumSchedulerPlanStep;
}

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
    <li
      ref={setNodeRef}
      aria-label={label}
      className="ha-vacuum-scheduler-timeline-item ha-vacuum-scheduler-plan-step"
      data-dragging={isDragging ? 'true' : undefined}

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
    </li>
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
          <SortableList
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
              <ul aria-label={t('Cleaning steps')} className="ha-vacuum-scheduler-timeline-list">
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
              </ul>
            </SortableContext>
          </SortableList>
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
