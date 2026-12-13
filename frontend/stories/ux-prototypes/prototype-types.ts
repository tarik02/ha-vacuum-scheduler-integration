import type { VacuumSchedulerRoom } from '../../src/domain';

export type PrototypeDemoState = 'idle' | 'active' | 'error';
export type PrototypeRunMode = 'vacuum' | 'vacuum_mop' | 'mop' | 'mop_after_vacuum';
export type PrototypeMopPasses = 1 | 2 | 3 | 4;

export interface PrototypeRunSettings {
  mode: PrototypeRunMode;
  mopPasses: PrototypeMopPasses;
  suctionLevel: 0 | 1 | 2 | 3;
  waterLevel: 1 | 2 | 3 | 4 | 5;
}

export interface PrototypeTask {
  id: string;
  roomId: string;
  roomName: string;
  settings: PrototypeRunSettings;
  status: 'done' | 'running' | 'pending';
}

export function settingsFromRoom(room: VacuumSchedulerRoom): PrototypeRunSettings {
  const mode: PrototypeRunMode =
    room.cleaning_mode === 'vacuum'
      ? 'vacuum'
      : room.cleaning_mode === 'mop'
        ? 'mop'
        : room.cleaning_mode === 'mop_after_vacuum'
          ? 'mop_after_vacuum'
          : 'vacuum_mop';
  const suctionLevel =
    room.suction_level === 0 ||
    room.suction_level === 1 ||
    room.suction_level === 3
      ? room.suction_level
      : 2;
  const waterLevel =
    room.water_volume <= 1
      ? 1
      : room.water_volume === 2
        ? 2
        : room.water_volume === 3
          ? 3
          : room.water_volume === 4
            ? 4
            : 5;

  return {
    mode,
    mopPasses: 1,
    suctionLevel,
    waterLevel,
  };
}

export function taskFromRoom(room: VacuumSchedulerRoom, index: number): PrototypeTask {
  return {
    id: `prototype-task-${room.id}-${index}`,
    roomId: room.id,
    roomName: room.name,
    settings: settingsFromRoom(room),
    status: 'pending',
  };
}

export function runSettingsSummary(settings: PrototypeRunSettings): string {
  const mode =
    settings.mode === 'vacuum'
      ? 'Vacuum'
      : settings.mode === 'mop'
        ? 'Mop'
        : settings.mode === 'mop_after_vacuum'
          ? 'Vacuum, then mop'
          : 'Vacuum + mop';
  const mopPasses = settings.mode === 'vacuum' ? '' : ` · mop ×${settings.mopPasses}`;
  return `${mode}${mopPasses}`;
}
