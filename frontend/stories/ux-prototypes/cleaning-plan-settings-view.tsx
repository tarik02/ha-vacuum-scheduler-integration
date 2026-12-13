import type { ReactNode } from 'react';
import { useMemo, useState } from 'preact/hooks';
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

import SegmentedControl from '../../src/components/SegmentedControl';
import type { VacuumSchedulerRoom } from '../../src/domain';
import MopStrategySection from '../../src/sections/MopStrategySection';
import RoomCard from '../../src/sections/RoomCard';
import ScheduleSection from '../../src/sections/ScheduleSection';
import {
  useVacuumSchedulerCardStore,
  useVacuumSchedulerCardStoreSelector,
} from '../../src/state/vacuum-scheduler-store';
import { PrototypeViewHeader } from './prototype-shared';

export type MopPassCount = 1 | 2;

type CleaningPlanSettingsTab = 'rooms' | 'schedule' | 'preferences';

interface CleaningPlanSettingsViewProps {
  readonly notice?: ReactNode;
  readonly onBack: () => void;
  readonly onMopPassesChange: (roomId: string, passes: MopPassCount) => void;
  readonly onRoomOrderChange: (roomIds: string[]) => void;
  readonly roomOrder: readonly string[];
}

interface SortableSettingsRoomRowProps {
  readonly position: number;
  readonly room: VacuumSchedulerRoom;
}

const SortableSettingsRoomRow = ({ position, room }: SortableSettingsRoomRowProps) => {
  const { attributes, listeners, setActivatorNodeRef, setNodeRef, transform, transition } =
    useSortable({ id: room.id });
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      aria-label={`${room.name}, room position ${position}`}
      className="ha-vacuum-scheduler-timeline-item ha-vacuum-scheduler-ux-selected-room-row ha-vacuum-scheduler-ux-settings-order-row"
      role="listitem"
      style={style}
    >
      <button
        ref={setActivatorNodeRef}
        aria-label={`Reorder ${room.name}`}
        className="ha-vacuum-scheduler-drag-handle ha-vacuum-scheduler-ux-sort-handle"
        type="button"
        {...attributes}
        {...listeners}
      >
        <ha-icon icon="mdi:drag"></ha-icon>
      </button>
      <div className="ha-vacuum-scheduler-timeline-copy">
        <strong>{room.name}</strong>
      </div>
    </div>
  );
};

export const CleaningPlanSettingsView = ({
  notice,
  onBack,
  onMopPassesChange,
  onRoomOrderChange,
  roomOrder,
}: CleaningPlanSettingsViewProps) => {
  const { actions } = useVacuumSchedulerCardStore();
  const rooms = useVacuumSchedulerCardStoreSelector((state) => state.schedulerState?.rooms ?? []);
  const loading = useVacuumSchedulerCardStoreSelector((state) => state.loading);
  const [tab, setTab] = useState<CleaningPlanSettingsTab>('rooms');
  const [reorderingRooms, setReorderingRooms] = useState(false);
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );
  const orderedRooms = useMemo(() => {
    const roomsById = new Map(rooms.map((room) => [room.id, room]));
    return roomOrder.flatMap((roomId) => {
      const room = roomsById.get(roomId);
      return room ? [room] : [];
    });
  }, [roomOrder, rooms]);

  if (reorderingRooms) {
    return (
      <div className="ha-vacuum-scheduler-ux-view-frame">
        <PrototypeViewHeader
          onBack={() => setReorderingRooms(false)}
          title="Reorder rooms"
        />
        <div className="ha-vacuum-scheduler-ux-view-scroll">
          {orderedRooms.length === 0 ? (
            <div className="ha-vacuum-scheduler-empty ha-vacuum-scheduler-section-empty ha-vacuum-scheduler-rooms-empty">
              <ha-icon icon="mdi:home-search"></ha-icon>
              <strong>No rooms configured</strong>
            </div>
          ) : (
            <DndContext
              collisionDetection={closestCenter}
              sensors={sensors}
              onDragEnd={(event: DragEndEvent) => {
                const { active, over } = event;
                if (over && active.id !== over.id) {
                  const oldIndex = roomOrder.findIndex((roomId) => roomId === active.id);
                  const newIndex = roomOrder.findIndex((roomId) => roomId === over.id);
                  if (oldIndex !== -1 && newIndex !== -1) {
                    onRoomOrderChange(arrayMove([...roomOrder], oldIndex, newIndex));
                  }
                }
              }}
            >
              <SortableContext
                items={orderedRooms.map((room) => room.id)}
                strategy={verticalListSortingStrategy}
              >
                <div
                  aria-label="Room display order"
                  className="ha-vacuum-scheduler-timeline-list"
                  role="list"
                >
                  {orderedRooms.map((room, index) => (
                    <SortableSettingsRoomRow
                      key={room.id}
                      position={index + 1}
                      room={room}
                    />
                  ))}
                </div>
              </SortableContext>
            </DndContext>
          )}
        </div>
        <div className="ha-vacuum-scheduler-ux-footer-actions ha-vacuum-scheduler-ux-flow-actions">
          <button
            className="ha-vacuum-scheduler-action-button ha-vacuum-scheduler-ux-primary-action"
            type="button"
            onClick={() => setReorderingRooms(false)}
          >
            Done
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="ha-vacuum-scheduler-ux-view-frame">
      <PrototypeViewHeader
        actions={
          tab === 'rooms' ? (
            <button
              className="ha-vacuum-scheduler-action-button"
              type="button"
              onClick={() => setReorderingRooms(true)}
            >
              <ha-icon icon="mdi:sort"></ha-icon>
              Reorder
            </button>
          ) : undefined
        }
        onBack={onBack}
        title="Settings"
      />
      <div className="ha-vacuum-scheduler-ux-view-scroll">
        {notice}
        <SegmentedControl<CleaningPlanSettingsTab>
          ariaLabel="Scheduler settings"
          className="ha-vacuum-scheduler-ux-manage-tabs"
          options={[
            { content: 'Rooms', value: 'rooms' },
            { content: 'Schedule', value: 'schedule' },
            { content: 'Preferences', value: 'preferences' },
          ]}
          value={tab}
          onChange={(value) => {
            if (!Array.isArray(value)) {
              setTab(value);
            }
          }}
        />
        {tab === 'rooms' ? (
          <section
            className="ha-vacuum-scheduler-ux-settings-rooms"
            data-layout-id="rooms-section"
          >
            <div className="ha-vacuum-scheduler-rooms">
              {orderedRooms.length === 0 ? (
                <div className="ha-vacuum-scheduler-empty ha-vacuum-scheduler-section-empty ha-vacuum-scheduler-rooms-empty">
                  <ha-icon icon="mdi:home-search"></ha-icon>
                  <strong>No rooms configured</strong>
                </div>
              ) : (
                orderedRooms.map((room) => (
                  <RoomCard
                    key={room.id}
                    kind="settings"
                    loading={loading}
                    room={room}
                    onUpdateRoom={(selectedRoom, patch) => {
                      if (patch.mop_passes !== undefined) {
                        onMopPassesChange(selectedRoom.id, patch.mop_passes);
                      }
                      void actions.updateRoom(selectedRoom, patch);
                    }}
                    onUpdateRoomValue={(selectedRoom, field, value) =>
                      void actions.updateRoomValue(selectedRoom, field, value)
                    }
                  />
                ))
              )}
            </div>
          </section>
        ) : tab === 'schedule' ? (
          <ScheduleSection />
        ) : (
          <MopStrategySection />
        )}
      </div>
    </div>
  );
};
