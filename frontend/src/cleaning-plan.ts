import type { VacuumSchedulerPlanStep, VacuumSchedulerRoom, VacuumSchedulerState } from './domain';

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

export function roomStep(
  room: VacuumSchedulerRoom,
  kind: VacuumSchedulerPlanStep['kind'],
): VacuumSchedulerPlanStep {
  return kind === 'mop'
    ? { room_id: room.id, kind, water_volume: room.water_volume }
    : { room_id: room.id, kind, iterations: room.repeats, suction_level: room.suction_level };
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
    if (vacuumsRoom) immediateSteps.push(roomStep(room, 'vacuum'));
    const roomMopSteps = mopsRoom
      ? Array.from({ length: room.mop_passes }, () => roomStep(room, 'mop'))
      : [];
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
