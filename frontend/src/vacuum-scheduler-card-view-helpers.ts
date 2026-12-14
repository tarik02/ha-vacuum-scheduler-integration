import type { Translate } from './i18n';
import type {
  VacuumSchedulerPlanStep,
  VacuumSchedulerRoom,
  VacuumSchedulerRunStep,
  VacuumSchedulerRunStepStatus,
  VacuumSchedulerScheduleItem,
  VacuumSchedulerState,
} from './domain';

export const WEEKDAYS = [
  ['monday', 'Mon'],
  ['tuesday', 'Tue'],
  ['wednesday', 'Wed'],
  ['thursday', 'Thu'],
  ['friday', 'Fri'],
  ['saturday', 'Sat'],
  ['sunday', 'Sun'],
] as const;

export const MODE_OPTIONS = [
  { icon: 'mdi:robot-vacuum', label: 'Vacuum', value: 'vacuum' },
  { icon: 'mdi:water', label: 'Mop', value: 'mop' },
  { icon: 'mdi:robot-vacuum-variant', label: 'Vacuum + mop', value: 'vacuum_mop' },
  { icon: 'mdi:water-sync', label: 'Mop after vacuum', value: 'mop_after_vacuum' },
] as const;

export const REPEAT_OPTIONS = [1, 2, 3, 4];

export const SUCTION_OPTIONS = [
  { icon: 'mdi:fan-speed-1', label: 'Suction 0', value: 0 },
  { icon: 'mdi:fan-speed-1', label: 'Suction 1', value: 1 },
  { icon: 'mdi:fan-speed-2', label: 'Suction 2', value: 2 },
  { icon: 'mdi:fan-speed-3', label: 'Suction 3', value: 3 },
];

export const WATER_OPTIONS = [
  { icon: 'mdi:water-outline', label: 'Water 1', value: 1 },
  { icon: 'mdi:water', label: 'Water 2', value: 2 },
  { icon: 'mdi:waves', label: 'Water 3', value: 3 },
  { icon: 'mdi:waves-arrow-up', label: 'Water 4', value: 4 },
  { icon: 'mdi:waves-arrow-up', label: 'Water 5', value: 5 },
];

export const MOP_AFTER_VACUUM_STRATEGY_OPTIONS = [
  { label: 'Mop each room', value: 'per_room' },
  { label: 'Mop after all', value: 'after_all' },
] as const;

export function scheduleItemDays(item: VacuumSchedulerScheduleItem): string[] {
  if (Array.isArray(item.days)) {
    return item.days;
  }
  const legacyDay = (item as VacuumSchedulerScheduleItem & { day?: string }).day;
  return legacyDay ? [legacyDay] : [];
}

export function normalizeScheduleTime(value: string): string {
  const match = value.trim().match(/^(\d{1,2}):?(\d{2})$/);
  if (!match) {
    return '10:00';
  }
  const hour = Math.min(23, Math.max(0, Number(match[1])));
  const minute = Math.min(59, Math.max(0, Number(match[2])));
  return `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
}

export function scheduleTimePart(time: string, part: 'hour' | 'minute'): string {
  const [hour = '10', minute = '00'] = normalizeScheduleTime(time).split(':');
  return part === 'hour' ? hour : minute;
}

export function modeOption(value: string) {
  return MODE_OPTIONS.find((option) => option.value === value) ?? MODE_OPTIONS[2];
}

export function modeShortLabel(value: string): string {
  if (value === 'vacuum') {
    return 'Vac';
  }
  if (value === 'mop') {
    return 'Mop';
  }
  if (value === 'mop_after_vacuum') {
    return 'M+V';
  }
  return 'V+M';
}

export function compareRoomsForDisplay(a: VacuumSchedulerRoom, b: VacuumSchedulerRoom): number {
  if (a.enabled !== b.enabled) {
    return a.enabled ? -1 : 1;
  }
  return a.next_clean.localeCompare(b.next_clean) || a.name.localeCompare(b.name);
}

export function formatDate(value: string | null | undefined): string {
  if (!value) {
    return 'Never';
  }
  return value.slice(0, 10);
}

export function formatDateTime(value: string | null | undefined): string {
  if (!value) {
    return 'Now';
  }
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return value;
  }
  return date.toLocaleString([], {
    hour: '2-digit',
    minute: '2-digit',
    month: 'short',
    day: 'numeric',
  });
}

export function mopPassNumber(
  steps: readonly (VacuumSchedulerPlanStep | VacuumSchedulerRunStep)[],
  stepIndex: number,
  roomId: string,
): number {
  return steps
    .slice(0, stepIndex + 1)
    .filter((step) => step.kind === 'mop' && step.room_id === roomId).length;
}

export function cleaningStepSummary(
  step: VacuumSchedulerPlanStep | VacuumSchedulerRunStep,
  passNumber: number,
  t: Translate,
): string {
  return step.kind === 'vacuum'
    ? `${t('Vacuum')} ×${step.iterations} · ${t('Suction')} ${step.suction_level}`
    : `${t('Mop pass')} ${passNumber} · ${t('Water')} ${step.water_volume}`;
}

export function runStepStatusLabel(status: VacuumSchedulerRunStepStatus): string {
  switch (status) {
    case 'pending':
      return 'pending';
    case 'running':
      return 'cleaning';
    case 'done':
      return 'done';
    case 'skipped':
      return 'skipped';
    case 'cancelled':
      return 'cancelled';
    case 'failed':
      return 'failed';
  }
}

export function runStepIndicatorIcon(status: VacuumSchedulerRunStepStatus): string {
  switch (status) {
    case 'done':
      return 'mdi:check-circle';
    case 'skipped':
      return 'mdi:skip-next-circle';
    case 'cancelled':
      return 'mdi:close-circle';
    case 'failed':
      return 'mdi:alert-circle';
    case 'running':
      return 'mdi:play-circle';
    case 'pending':
      return 'mdi:circle-outline';
  }
}

export function vacuumStatusEntries(
  state: VacuumSchedulerState | undefined,
): Array<[string, string]> {
  const status = state?.vacuum_status;
  if (!status) {
    return [];
  }
  const entries: Array<[string, string]> = [
    ['State', status.state ?? 'unknown'],
    ['Mode', status.mode ?? 'unknown'],
    ['Fan', status.fan ?? 'unknown'],
    ['Water', status.water ?? 'unknown'],
    ['Flag', status.status_flag ?? 'unknown'],
    ['Dock', status.dock_status ?? 'unknown'],
    ['Battery', status.battery_level ? `${status.battery_level}%` : 'unknown'],
    ['Mop pad', status.mop_attachment ?? 'unknown'],
  ];
  if (status.error && status.error !== 'none' && status.error !== 'unknown') {
    entries.push(['Error', status.error]);
  }
  return entries;
}
