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
import type { VacuumSchedulerRoom } from '../domain';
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
    <li
      ref={setNodeRef}
      aria-label={`${room.name} · ${t('Cleaning order')} ${position}`}
      className="ha-vacuum-scheduler-timeline-item ha-vacuum-scheduler-selected-room-row"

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
    </li>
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
            <SortableList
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
                <ul
                  aria-label={t('Selected rooms in cleaning order')}
                  className="ha-vacuum-scheduler-timeline-list"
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
                </ul>
              </SortableContext>
            </SortableList>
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
