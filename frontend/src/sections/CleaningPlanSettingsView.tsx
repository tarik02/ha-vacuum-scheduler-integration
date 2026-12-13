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

import SegmentedControl from '../components/SegmentedControl';
import Switch from '../components/Switch';
import Tooltip from '../components/Tooltip';
import ViewHeader from '../components/ViewHeader';
import { orderVacuumSchedulerRooms } from '../cleaning-plan';
import type { VacuumSchedulerRoom } from '../domain';
import {
  useVacuumSchedulerCardStore,
  useVacuumSchedulerCardStoreSelector,
} from '../state/vacuum-scheduler-store';
import MopStrategySection from './MopStrategySection';
import RoomCard from './RoomCard';
import ScheduleSection from './ScheduleSection';

type SettingsTab = 'rooms' | 'schedule' | 'preferences';

interface CleaningPlanSettingsViewProps {
  readonly notice?: ReactNode;
  readonly onBack: () => void;
}

interface SortableSettingsRoomRowProps {
  readonly busy: boolean;
  readonly position: number;
  readonly room: VacuumSchedulerRoom;
}

const SortableSettingsRoomRow = ({ busy, position, room }: SortableSettingsRoomRowProps) => {
  const { attributes, listeners, setActivatorNodeRef, setNodeRef, transform, transition } =
    useSortable({ disabled: busy, id: room.id });

  return (
    <div
      ref={setNodeRef}
      aria-label={`${room.name}, room position ${position}`}
      className="ha-vacuum-scheduler-timeline-item ha-vacuum-scheduler-settings-order-row"
      role="listitem"
      style={{ transform: CSS.Transform.toString(transform), transition }}
    >
      <button
        ref={setActivatorNodeRef}
        aria-label={`Reorder ${room.name}`}
        className="ha-vacuum-scheduler-drag-handle ha-vacuum-scheduler-sort-handle"
        disabled={busy}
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

const CleaningPlanSettingsView = ({ notice, onBack }: CleaningPlanSettingsViewProps) => {
  const { actions } = useVacuumSchedulerCardStore();
  const schedulerState = useVacuumSchedulerCardStoreSelector((state) => state.schedulerState);
  const loading = useVacuumSchedulerCardStoreSelector((state) => state.loading);
  const [tab, setTab] = useState<SettingsTab>('rooms');
  const [reorderingRooms, setReorderingRooms] = useState(false);
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );
  const rooms = schedulerState?.rooms ?? [];
  const roomOrder = schedulerState?.room_order ?? [];
  const orderedRooms = useMemo(
    () => orderVacuumSchedulerRooms(rooms, roomOrder),
    [roomOrder, rooms],
  );
  const orderedRoomIds = orderedRooms.map((room) => room.id);

  if (reorderingRooms) {
    return (
      <div className="ha-vacuum-scheduler-view-frame">
        <ViewHeader onBack={() => setReorderingRooms(false)} title="Reorder rooms" />
        <div className="ha-vacuum-scheduler-view-scroll">
          {notice}
          {orderedRooms.length === 0 ? (
            <div className="ha-vacuum-scheduler-empty ha-vacuum-scheduler-section-empty">
              <ha-icon icon="mdi:home-search"></ha-icon>
              <strong>No rooms configured</strong>
            </div>
          ) : (
            <DndContext
              collisionDetection={closestCenter}
              sensors={sensors}
              onDragEnd={(event: DragEndEvent) => {
                if (loading || !event.over || event.active.id === event.over.id) {
                  return;
                }
                const oldIndex = orderedRoomIds.findIndex(
                  (roomId) => roomId === event.active.id,
                );
                const newIndex = orderedRoomIds.findIndex(
                  (roomId) => roomId === event.over?.id,
                );
                if (oldIndex !== -1 && newIndex !== -1) {
                  void actions.updateRoomOrder(arrayMove(orderedRoomIds, oldIndex, newIndex));
                }
              }}
            >
              <SortableContext items={orderedRoomIds} strategy={verticalListSortingStrategy}>
                <div
                  aria-label="Room display order"
                  className="ha-vacuum-scheduler-timeline-list"
                  role="list"
                >
                  {orderedRooms.map((room, index) => (
                    <SortableSettingsRoomRow
                      key={room.id}
                      busy={loading}
                      position={index + 1}
                      room={room}
                    />
                  ))}
                </div>
              </SortableContext>
            </DndContext>
          )}
        </div>
        <div className="ha-vacuum-scheduler-footer-actions ha-vacuum-scheduler-flow-actions">
          <button
            className="ha-vacuum-scheduler-action-button ha-vacuum-scheduler-primary-action"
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
    <div className="ha-vacuum-scheduler-view-frame">
      <ViewHeader
        actions={
          tab === 'rooms' && orderedRooms.length > 1 ? (
            <button
              className="ha-vacuum-scheduler-action-button"
              type="button"
              onClick={() => setReorderingRooms(true)}
            >
              <ha-icon icon="mdi:sort"></ha-icon>
              Reorder
            </button>
          ) : tab === 'schedule' ? (
            <Tooltip content="Add schedule">
              <button
                aria-label="Add schedule"
                className="ha-vacuum-scheduler-add-btn"
                disabled={loading}
                type="button"
                onClick={() => void actions.schedule.addSchedule()}
              >
                <ha-icon icon="mdi:plus"></ha-icon>
              </button>
            </Tooltip>
          ) : undefined
        }
        onBack={onBack}
        title="Settings"
      />
      <div className="ha-vacuum-scheduler-view-scroll">
        {notice}
        <SegmentedControl<SettingsTab>
          ariaLabel="Scheduler settings"
          className="ha-vacuum-scheduler-settings-tabs"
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
          <section className="ha-vacuum-scheduler-settings-rooms" data-layout-id="rooms-section">
            <div className="ha-vacuum-scheduler-rooms">
              {orderedRooms.length === 0 ? (
                <div className="ha-vacuum-scheduler-empty ha-vacuum-scheduler-section-empty">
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
                    onUpdateRoom={(selectedRoom, patch) =>
                      void actions.updateRoom(selectedRoom, patch)
                    }
                    onUpdateRoomValue={(selectedRoom, field, value) =>
                      void actions.updateRoomValue(selectedRoom, field, value)
                    }
                  />
                ))
              )}
            </div>
          </section>
        ) : tab === 'schedule' ? (
          <ScheduleSection showHeading={false} />
        ) : (
          <div className="ha-vacuum-scheduler-settings-preferences">
            <div className="ha-vacuum-scheduler-preference-row">
              <div>
                <strong>Automation</strong>
                <span>Run enabled schedules automatically</span>
              </div>
              <Switch
                ariaLabel="Automatic cleaning"
                checked={schedulerState?.enabled ?? false}
                disabled={loading}
                onChange={(checked) => void actions.updateGlobal({ enabled: checked })}
              />
            </div>
            <MopStrategySection showHeading={false} />
          </div>
        )}
      </div>
    </div>
  );
};

export default CleaningPlanSettingsView;
