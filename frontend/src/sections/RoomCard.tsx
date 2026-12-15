import { useTranslate } from '../i18n';
import type { VacuumSchedulerMopPassCount, VacuumSchedulerRoom } from '../domain';
import NumberStepper from '../components/NumberStepper';
import SegmentedControl, { type SegmentedControlOption } from '../components/SegmentedControl';
import Switch from '../components/Switch';
import {
  MODE_OPTIONS,
  REPEAT_OPTIONS,
  SUCTION_OPTIONS,
  WATER_OPTIONS,
  formatDate,
} from '../vacuum-scheduler-card-view-helpers';

type MopPassValue = '1' | '2';

const MOP_PASS_OPTIONS: ReadonlyArray<SegmentedControlOption<MopPassValue>> = [
  { content: 1, title: '1 mop pass', value: '1' },
  { content: 2, title: '2 mop passes', value: '2' },
];

const MOP_PASS_COUNTS: Record<MopPassValue, VacuumSchedulerMopPassCount> = {
  '1': 1,
  '2': 2,
};

const MOP_PASS_VALUES: Record<VacuumSchedulerMopPassCount, MopPassValue> = {
  1: '1',
  2: '2',
};

interface RoomCardBaseProps {
  readonly loading?: boolean;
  readonly onUpdateRoom: (
    room: VacuumSchedulerRoom,
    patch: Partial<VacuumSchedulerRoom>,
  ) => void | Promise<void>;
  readonly onUpdateRoomValue: <Field extends keyof VacuumSchedulerRoom>(
    room: VacuumSchedulerRoom,
    field: Field,
    value: VacuumSchedulerRoom[Field],
  ) => void | Promise<void>;
  readonly room: VacuumSchedulerRoom;
}

interface RoomCardProps extends RoomCardBaseProps {
  readonly onMarkRoomClean: () => void;
}
const RoomCard = (props: Readonly<RoomCardProps>) => {
  const t = useTranslate();
  const { room, loading = false, onUpdateRoom, onUpdateRoomValue } = props;
  return (
    <article className="ha-vacuum-scheduler-room-settings">
      <div className="ha-vacuum-scheduler-room-head">
        <div className="ha-vacuum-scheduler-checkbox-row ha-vacuum-scheduler-room-title">
          <span>{room.name}</span>
        </div>
        <div className="ha-vacuum-scheduler-room-head-actions">
          <div className="ha-vacuum-scheduler-room-settings-meta">
            <span>
              <small>{t('Next')}</small>
              <strong>{t(formatDate(room.next_clean))}</strong>
            </span>
            <span>
              <small>{t('Last')}</small>
              <strong>{t(formatDate(room.last_cleaned))}</strong>
            </span>
          </div>
        </div>
      </div>
      <div className="ha-vacuum-scheduler-room-controls">
        <div className="ha-vacuum-scheduler-compact-field ha-vacuum-scheduler-room-schedule-field">
          <span className="ha-vacuum-scheduler-control-label">{t('Automation')}</span>
          <div className="ha-vacuum-scheduler-room-schedule-control">
            <Switch
              ariaLabel={`${room.name} · ${t('automatic schedule')}`}
              checked={room.enabled}
              className="ha-vacuum-scheduler-room-enabled-switch"
              disabled={loading}
              onChange={(checked) => {
                void onUpdateRoom(room, { enabled: checked });
              }}
            />
            <span className="ha-vacuum-scheduler-control-label">{t('Every')}</span>
            <NumberStepper
              ariaLabel={`${room.name} · ${t('frequency days')}`}
              className="ha-vacuum-scheduler-frequency-stepper"
              decrementLabel={t('Decrease days')}
              disabled={loading}
              incrementLabel={t('Increase days')}
              min={1}
              value={room.frequency_days}
              onChange={(value) => {
                void onUpdateRoom(room, { frequency_days: value });
              }}
            />
            <span className="ha-vacuum-scheduler-control-label">{t('days')}</span>
          </div>
        </div>
        <div className="ha-vacuum-scheduler-compact-field ha-vacuum-scheduler-mode-field">
          <span className="ha-vacuum-scheduler-control-label">{t('Mode')}</span>
          <SegmentedControl
            className="ha-vacuum-scheduler-mode-segments"
            ariaLabel={`${room.name} · ${t('cleaning mode')}`}
            disabled={loading}
            options={MODE_OPTIONS.map((option) => ({
              content: <ha-icon icon={option.icon}></ha-icon>,
              title: t(option.label),
              value: option.value,
            }))}
            value={room.cleaning_mode}
            onChange={(value) => {
              if (!Array.isArray(value)) {
                void onUpdateRoomValue(room, 'cleaning_mode', value);
              }
            }}
          />
        </div>

        <div className="ha-vacuum-scheduler-compact-field">
          <span className="ha-vacuum-scheduler-control-label">{t('Repeat')}</span>
          <SegmentedControl
            ariaLabel={`${room.name} · ${t('repeat count')}`}
            disabled={loading}
            options={REPEAT_OPTIONS.map((value) => ({
              content: value,
              title: `${t('Repeat')} ×${value}`,
              value: String(value),
            }))}
            value={String(room.repeats)}
            onChange={(value) => {
              void onUpdateRoomValue(room, 'repeats', Number(value));
            }}
          />
        </div>

        <div className="ha-vacuum-scheduler-compact-field">
          <span className="ha-vacuum-scheduler-control-label">{t('Suction')}</span>
          <SegmentedControl
            ariaLabel={`${room.name} · ${t('suction level')}`}
            disabled={loading}
            options={SUCTION_OPTIONS.map((option) => ({
              content: (
                <>
                  <ha-icon icon={option.icon}></ha-icon>
                  <span>{option.value}</span>
                </>
              ),
              title: t(option.label),
              value: String(option.value),
            }))}
            value={String(room.suction_level)}
            onChange={(value) => {
              void onUpdateRoomValue(room, 'suction_level', Number(value));
            }}
          />
        </div>

        <div className="ha-vacuum-scheduler-compact-field">
          <span className="ha-vacuum-scheduler-control-label">{t('Water')}</span>
          <SegmentedControl
            ariaLabel={`${room.name} · ${t('water level')}`}
            disabled={loading}
            options={WATER_OPTIONS.map((option) => ({
              content: (
                <>
                  <ha-icon icon={option.icon}></ha-icon>
                  <span>{option.value}</span>
                </>
              ),
              title: t(option.label),
              value: String(option.value),
            }))}
            value={String(room.water_volume)}
            onChange={(value) => {
              void onUpdateRoomValue(room, 'water_volume', Number(value));
            }}
          />
        </div>

        <div className="ha-vacuum-scheduler-compact-field">
          <span className="ha-vacuum-scheduler-control-label">{t('Mop passes')}</span>
          <SegmentedControl<MopPassValue>
            ariaLabel={`${room.name} · ${t('mop passes')}`}
            disabled={loading || room.cleaning_mode === 'vacuum'}
            options={MOP_PASS_OPTIONS.map((option) => ({
              ...option,
              title: option.title && t(option.title),
            }))}
            value={MOP_PASS_VALUES[room.mop_passes]}
            onChange={(value) => {
              if (!Array.isArray(value)) {
                void onUpdateRoom(room, { mop_passes: MOP_PASS_COUNTS[value] });
              }
            }}
          />
        </div>
        <button
          className="ha-vacuum-scheduler-action-button"
          type="button"
          disabled={loading}
          onClick={props.onMarkRoomClean}
        >
          {t('Mark as cleaned manually')}
        </button>
      </div>
    </article>
  );
};
export default RoomCard;
