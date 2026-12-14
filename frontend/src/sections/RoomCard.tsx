import { useTranslate } from '../i18n';
import type { VacuumSchedulerMopPassCount, VacuumSchedulerRoom } from '../domain';
import Collapsible from '../components/Collapsible';
import NumberStepper from '../components/NumberStepper';
import SegmentedControl, { type SegmentedControlOption } from '../components/SegmentedControl';
import Switch from '../components/Switch';
import Tooltip from '../components/Tooltip';
import {
  MODE_OPTIONS,
  REPEAT_OPTIONS,
  SUCTION_OPTIONS,
  WATER_OPTIONS,
  formatDate,
  modeOption,
  modeShortLabel,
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

interface CleaningRoomCardProps extends RoomCardBaseProps {
  readonly expanded?: boolean;
  readonly kind: 'cleaning';
  readonly onMarkRoomClean: (room: VacuumSchedulerRoom) => void | Promise<void>;
  readonly onSkipRoomToday: (room: VacuumSchedulerRoom) => void | Promise<void>;
  readonly onToggleRoomExpanded: (roomId: string) => void;
  readonly onToggleSelected: (roomId: string, checked: boolean) => void;
  readonly selected?: boolean;
  readonly skippedToday?: boolean;
}

interface SettingsRoomCardProps extends RoomCardBaseProps {
  readonly kind: 'settings';
  readonly onMarkRoomClean: () => void;
}

type RoomCardProps = CleaningRoomCardProps | SettingsRoomCardProps;

const RoomCard = (props: Readonly<RoomCardProps>) => {
  const t = useTranslate();
  const { room, loading = false, onUpdateRoom, onUpdateRoomValue } = props;
  const expanded = props.kind === 'settings' || (props.expanded ?? false);
  const controlsDisabled = loading || (props.kind === 'cleaning' && !room.enabled);

  const onExpandedChange = (open: boolean) => {
    if (props.kind === 'cleaning' && open !== expanded) {
      props.onToggleRoomExpanded(room.id);
    }
  };

  return (
    <Collapsible.Root
      open={expanded}
      render={
        <article
          className={`${props.kind === 'settings' ? 'ha-vacuum-scheduler-room-settings' : ''} ${!expanded ? 'ha-vacuum-scheduler-collapsed' : ''} ${props.kind === 'cleaning' && room.due ? 'ha-vacuum-scheduler-due' : ''}`}
        />
      }
      onOpenChange={props.kind === 'cleaning' ? onExpandedChange : undefined}
    >
      <div className="ha-vacuum-scheduler-room-head">
        <div className="ha-vacuum-scheduler-checkbox-row ha-vacuum-scheduler-room-title">
          {props.kind === 'cleaning' ? (
            <input
              aria-label={`${room.name} · ${t('selected')}`}
              checked={props.selected ?? false}
              className="ha-vacuum-scheduler-room-checkbox"
              type="checkbox"
              onChange={(event) => {
                props.onToggleSelected(room.id, event.currentTarget.checked);
              }}
            />
          ) : null}
          <span>{room.name}</span>
        </div>
        <div className="ha-vacuum-scheduler-room-head-actions">
          {props.kind === 'cleaning' ? (
            <>
              <button
                className="ha-vacuum-scheduler-room-mini-action"
                disabled={loading}
                title={t('Mark clean')}
                type="button"
                onClick={() => {
                  void props.onMarkRoomClean(room);
                }}
              >
                {t('Mark clean')}
              </button>
              <button
                className={`ha-vacuum-scheduler-room-mini-action${props.skippedToday ? ' ha-vacuum-scheduler-selected' : ''}`}
                disabled={loading}
                title={props.skippedToday ? t('Undo skip today') : t('Skip today')}
                type="button"
                onClick={() => {
                  void props.onSkipRoomToday(room);
                }}
              >
                {props.skippedToday ? t('Skipped') : t('Skip today')}
              </button>
            </>
          ) : null}
          {props.kind === 'settings' ? (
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
          ) : null}
          {props.kind === 'cleaning' ? (
            <Switch
              ariaLabel={`${room.name} · ${t('automatic schedule')}`}
              checked={room.enabled}
              className="ha-vacuum-scheduler-room-enabled-switch"
              onChange={(checked) => {
                void onUpdateRoom(room, { enabled: checked });
              }}
            />
          ) : null}
          {props.kind === 'cleaning' ? (
            <Tooltip content={expanded ? t('Collapse room') : t('Expand room')}>
              <Collapsible.Trigger
                aria-label={expanded ? t('Collapse room') : t('Expand room')}
                className="ha-vacuum-scheduler-room-expand"
                type="button"
              >
                <ha-icon icon={expanded ? 'mdi:chevron-up' : 'mdi:chevron-down'}></ha-icon>
              </Collapsible.Trigger>
            </Tooltip>
          ) : null}
        </div>
      </div>

      <Collapsible.Panel
        className={`ha-vacuum-scheduler-room-controls${props.kind === 'cleaning' && !room.enabled ? ' ha-vacuum-scheduler-disabled' : ''}`}
      >
        {props.kind === 'settings' ? (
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
        ) : (
          <>
            <div className="ha-vacuum-scheduler-compact-field ha-vacuum-scheduler-readonly-field">
              <span className="ha-vacuum-scheduler-control-label">{t('Next')}</span>
              <span className="ha-vacuum-scheduler-readonly-value">
                {t(formatDate(room.next_clean))}
              </span>
            </div>

            <div className="ha-vacuum-scheduler-compact-field ha-vacuum-scheduler-readonly-field">
              <span className="ha-vacuum-scheduler-control-label">{t('Last')}</span>
              <span className="ha-vacuum-scheduler-readonly-value">
                {t(formatDate(room.last_cleaned))}
              </span>
            </div>
          </>
        )}

        {props.kind === 'cleaning' ? (
          <div className="ha-vacuum-scheduler-compact-field ha-vacuum-scheduler-frequency-field">
            <span className="ha-vacuum-scheduler-control-label">{t('Every')}</span>
            <div className="ha-vacuum-scheduler-field-control ha-vacuum-scheduler-frequency-control">
              <NumberStepper
                ariaLabel={`${room.name} · ${t('frequency days')}`}
                className="ha-vacuum-scheduler-frequency-stepper"
                decrementLabel={t('Decrease days')}
                disabled={controlsDisabled}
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
        ) : null}

        <div className="ha-vacuum-scheduler-compact-field ha-vacuum-scheduler-mode-field">
          <span className="ha-vacuum-scheduler-control-label">{t('Mode')}</span>
          <SegmentedControl
            className="ha-vacuum-scheduler-mode-segments"
            ariaLabel={`${room.name} · ${t('cleaning mode')}`}
            disabled={controlsDisabled}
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
            disabled={controlsDisabled}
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
            disabled={controlsDisabled}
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
            disabled={controlsDisabled}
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

        {props.kind === 'settings' ? (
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
        ) : null}
        {props.kind === 'settings' && (
          <button
            className="ha-vacuum-scheduler-action-button"
            type="button"
            disabled={loading}
            onClick={props.onMarkRoomClean}
          >
            {t('Mark as cleaned manually')}
          </button>
        )}
      </Collapsible.Panel>
      {props.kind === 'cleaning' && !expanded ? (
        <div
          className={`ha-vacuum-scheduler-room-summary${!room.enabled ? ' ha-vacuum-scheduler-disabled' : ''}`}
        >
          <span title={t('Next clean')}>
            <ha-icon icon="mdi:calendar-clock"></ha-icon>
            <strong>{t('Next')}</strong>
            {t(formatDate(room.next_clean))}
          </span>
          <span title={t('Frequency')}>
            <ha-icon icon="mdi:calendar-sync"></ha-icon>
            <strong>{t('Every')}</strong>
            {room.frequency_days}d
          </span>
          <span title={modeOption(room.cleaning_mode).label}>
            <ha-icon icon={modeOption(room.cleaning_mode).icon}></ha-icon>
            <strong>{t('Mode')}</strong>
            {modeShortLabel(room.cleaning_mode)}
          </span>
          <span title={t('Repeats')}>
            <ha-icon icon="mdi:repeat"></ha-icon>
            <strong>{t('Repeat')}</strong>
            {room.repeats}
          </span>
          <span title={t('Suction')}>
            <ha-icon icon="mdi:fan"></ha-icon>
            <strong>{t('Suction')}</strong>
            {room.suction_level}
          </span>
          <span title={t('Water')}>
            <ha-icon icon="mdi:water"></ha-icon>
            <strong>{t('Water')}</strong>
            {room.water_volume}
          </span>
        </div>
      ) : null}
    </Collapsible.Root>
  );
};

export default RoomCard;
