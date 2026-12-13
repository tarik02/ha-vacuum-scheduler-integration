import { useCallback, useEffect, useMemo, useState } from 'preact/hooks';
import RoomCard from './RoomCard';
import { compareRoomsForDisplay } from '../vacuum-scheduler-card-view-helpers';
import type { VacuumSchedulerRoom } from '../domain';
import {
  useVacuumSchedulerCardStore,
  useVacuumSchedulerCardStoreSelector,
} from '../state/vacuum-scheduler-store';
import { useCurrentDate } from '../hooks/useCurrentDate';

interface RoomsSectionProps {
  previewSelectedRoomIds?: string[];
  previewExpandedRoomIds?: string[];
}

const RoomsSection = ({ previewSelectedRoomIds, previewExpandedRoomIds }: RoomsSectionProps) => {
  const { actions } = useVacuumSchedulerCardStore();
  const rooms = useVacuumSchedulerCardStoreSelector((state) => state.schedulerState?.rooms ?? []);
  const loading = useVacuumSchedulerCardStoreSelector((state) => state.loading);
  const selectedSchedulerId = useVacuumSchedulerCardStoreSelector(
    (state) => state.selectedSchedulerId,
  );

  const [selectedRoomIds, setSelectedRoomIds] = useState<string[]>(previewSelectedRoomIds ?? []);
  const [expandedRoomIds, setExpandedRoomIds] = useState<string[]>(previewExpandedRoomIds ?? []);
  const [roomOrderIds, setRoomOrderIds] = useState<string[]>(() =>
    [...rooms].sort(compareRoomsForDisplay).map((room) => room.id),
  );

  useEffect(() => {
    setSelectedRoomIds((current) => {
      if (previewSelectedRoomIds === undefined) return current;
      return [...new Set(previewSelectedRoomIds)];
    });
  }, [previewSelectedRoomIds, selectedSchedulerId]);

  useEffect(() => {
    setExpandedRoomIds((current) => {
      if (previewExpandedRoomIds === undefined) return current;
      return [...new Set(previewExpandedRoomIds)];
    });
  }, [previewExpandedRoomIds, selectedSchedulerId]);

  useEffect(() => {
    const roomIds = new Set(rooms.map((room) => room.id));
    setSelectedRoomIds((current) => current.filter((id) => roomIds.has(id)));
    setExpandedRoomIds((current) => current.filter((id) => roomIds.has(id)));
    setRoomOrderIds((previousOrder) => {
      if (previousOrder.length === 0 || selectedSchedulerId === undefined) {
        return [...rooms].sort(compareRoomsForDisplay).map((room) => room.id);
      }
      const keptIds = previousOrder.filter((roomId) => roomIds.has(roomId));
      const newIds = rooms
        .filter((room) => !keptIds.includes(room.id))
        .sort(compareRoomsForDisplay)
        .map((room) => room.id);
      return [...keptIds, ...newIds];
    });
  }, [rooms, selectedSchedulerId]);

  const toggleSelected = useCallback((roomId: string, checked: boolean) => {
    setSelectedRoomIds((current) =>
      checked ? [...new Set([...current, roomId])] : current.filter((id) => id !== roomId),
    );
  }, []);

  const toggleRoomExpanded = useCallback((roomId: string) => {
    setExpandedRoomIds((current) =>
      current.includes(roomId) ? current.filter((id) => id !== roomId) : [...current, roomId],
    );
  }, []);

  const orderedRooms = useMemo(() => {
    const order = new Map(roomOrderIds.map((roomId, index) => [roomId, index]));
    return [...rooms].sort(
      (a, b) =>
        (order.get(a.id) ?? Number.MAX_SAFE_INTEGER) - (order.get(b.id) ?? Number.MAX_SAFE_INTEGER),
    );
  }, [rooms, roomOrderIds]);

  const handleCleanSelected = useCallback(async () => {
    if (selectedRoomIds.length === 0) return;
    const steps = await actions.previewPlan(selectedRoomIds);
    if (steps.length > 0) {
      await actions.startPlan('custom', steps);
    }
  }, [actions, selectedRoomIds]);

  const today = useCurrentDate('yyyy-MM-dd', 60_000);

  return (
    <section data-layout-id="rooms-section">
      <div className="ha-vacuum-scheduler-section-head">
        <h3>Rooms</h3>
        <div className="ha-vacuum-scheduler-section-head-actions">
          <button
            className="ha-vacuum-scheduler-action-button"
            disabled={loading || selectedRoomIds.length === 0}
            type="button"
            onClick={handleCleanSelected}
          >
            Clean selected
          </button>
        </div>
      </div>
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
              kind="cleaning"
              room={room}
              loading={loading}
              expanded={expandedRoomIds.includes(room.id)}
              selected={selectedRoomIds.includes(room.id)}
              skippedToday={room.skipped_date === today}
              onToggleSelected={toggleSelected}
              onMarkRoomClean={(selectedRoom) => void actions.markRoomClean(selectedRoom)}
              onSkipRoomToday={(selectedRoom) => void actions.skipRoomToday(selectedRoom)}
              onToggleRoomExpanded={toggleRoomExpanded}
              onUpdateRoom={(selectedRoom, patch) => void actions.updateRoom(selectedRoom, patch)}
              onUpdateRoomValue={(selectedRoom, field, value) =>
                void actions.updateRoomValue(selectedRoom, field, value)
              }
            />
          ))
        )}
      </div>
    </section>
  );
};

export default RoomsSection;
