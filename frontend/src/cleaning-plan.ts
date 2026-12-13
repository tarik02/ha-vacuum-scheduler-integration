import type {
  VacuumSchedulerPlanStep,
  VacuumSchedulerRoom,
  VacuumSchedulerState,
} from './domain';

export function orderVacuumSchedulerRooms(
  rooms: readonly VacuumSchedulerRoom[],
  roomOrder: readonly string[],
): VacuumSchedulerRoom[] {
  const roomsById = new Map(rooms.map((room) => [room.id, room]));
  const orderedRooms = roomOrder.flatMap((roomId) => {
    const room = roomsById.get(roomId);
    if (!room) {
      return [];
    }
    roomsById.delete(roomId);
    return [room];
  });
  return [...orderedRooms, ...rooms.filter((room) => roomsById.has(room.id))];
}

export function createVacuumSchedulerPlan(
  state: VacuumSchedulerState,
  roomIds: readonly string[],
): VacuumSchedulerPlanStep[] {
  const roomsById = new Map(state.rooms.map((room) => [room.id, room]));
  const rooms: VacuumSchedulerRoom[] = [];
  const selectedRoomIds = new Set<string>();
  for (const roomId of roomIds) {
    const room = roomsById.get(roomId);
    if (!room) {
      throw new Error(`Unknown room_id: ${roomId}`);
    }
    if (!selectedRoomIds.has(roomId)) {
      selectedRoomIds.add(roomId);
      rooms.push(room);
    }
  }
  const immediateSteps: VacuumSchedulerPlanStep[] = [];
  const deferredMopSteps: VacuumSchedulerPlanStep[] = [];

  for (const room of rooms) {
    const vacuumsRoom =
      room.cleaning_mode === 'vacuum' ||
      room.cleaning_mode === 'vacuum_mop' ||
      room.cleaning_mode === 'mop_after_vacuum';
    const mopsRoom =
      room.cleaning_mode === 'mop' ||
      room.cleaning_mode === 'vacuum_mop' ||
      room.cleaning_mode === 'mop_after_vacuum';
    const roomVacuumSteps: VacuumSchedulerPlanStep[] = vacuumsRoom
      ? [
          {
            room_id: room.id,
            kind: 'vacuum',
            iterations: room.repeats,
            suction_level: room.suction_level,
          },
        ]
      : [];
    const roomMopSteps: VacuumSchedulerPlanStep[] = mopsRoom
      ? Array.from({ length: room.mop_passes }, (): VacuumSchedulerPlanStep => ({
          room_id: room.id,
          kind: 'mop',
          water_volume: room.water_volume,
        }))
      : [];

    immediateSteps.push(...roomVacuumSteps);
    if (
      state.mop_after_vacuum_strategy === 'after_all' &&
      (room.cleaning_mode === 'vacuum_mop' || room.cleaning_mode === 'mop_after_vacuum')
    ) {
      deferredMopSteps.push(...roomMopSteps);
    } else {
      immediateSteps.push(...roomMopSteps);
    }
  }

  return [...immediateSteps, ...deferredMopSteps];
}
