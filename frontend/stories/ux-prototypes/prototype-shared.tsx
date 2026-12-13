import type { CSSProperties, ReactNode } from 'react';
import { useEffect, useMemo, useRef, useState } from 'preact/hooks';

import SegmentedControl from '../../src/components/SegmentedControl';
import Switch from '../../src/components/Switch';
import type { VacuumSchedulerRoom } from '../../src/domain';
import ScheduleSection from '../../src/sections/ScheduleSection';
import IssueNoticeSection from '../../src/sections/IssueNoticeSection';
import MopStrategySection from '../../src/sections/MopStrategySection';
import RoomsSection from '../../src/sections/RoomsSection';
import VacuumStatusSection from '../../src/sections/VacuumStatusSection';
import {
  useVacuumSchedulerCardStore,
  useVacuumSchedulerCardStoreSelector,
} from '../../src/state/vacuum-scheduler-store';
import type {
  PrototypeDemoState,
  PrototypeMopPasses,
  PrototypeRunMode,
  PrototypeRunSettings,
  PrototypeTask,
} from './prototype-types';
import { runSettingsSummary } from './prototype-types';
import type { StoryTheme } from '../support/story-themes';

interface PrototypeStageStyle extends CSSProperties {
  ['--story-card-width']: string;
}

interface PrototypeStageProps {
  children: ReactNode;
  demoState: PrototypeDemoState;
  onDemoStateChange: (state: PrototypeDemoState) => void;
  themeControl?: {
    readonly onChange: (theme: StoryTheme) => void;
    readonly theme: StoryTheme;
  };
}

export const PrototypeStage = ({
  children,
  demoState,
  onDemoStateChange,
  themeControl,
}: PrototypeStageProps) => {
  const stageRef = useRef<HTMLElement>(null);
  const [previewTheme, setPreviewTheme] = useState<StoryTheme>(themeControl?.theme ?? 'light');
  const style = useMemo<PrototypeStageStyle>(
    () => ({ '--story-card-width': 'min(500px, calc(100vw - 32px))' }),
    [],
  );
  const controlledTheme = themeControl?.theme;

  useEffect(() => {
    if (!controlledTheme) {
      return;
    }

    setPreviewTheme(controlledTheme);
    stageRef.current?.closest('[data-ha-theme]')?.setAttribute('data-ha-theme', controlledTheme);
  }, [controlledTheme]);

  return (
    <section
      ref={stageRef}
      className="ha-vacuum-scheduler-preview-stage ha-vacuum-scheduler-ux-stage"
      data-story-shell
      data-story-stage
      style={style}
    >
      <ha-card
        className="ha-vacuum-scheduler-story-shell ha-vacuum-scheduler-story-shell--card"
        data-story-shell
      >
        {children}
      </ha-card>
      <div className="ha-vacuum-scheduler-ux-demo-controls">
        <div aria-label="Mock card state" className="ha-vacuum-scheduler-ux-demo-control-group">
          <span>Mock state</span>
          {(['idle', 'active', 'error'] satisfies PrototypeDemoState[]).map((state) => (
            <button
              className={`ha-vacuum-scheduler-action-button${demoState === state ? ' ha-vacuum-scheduler-selected' : ''}`}
              key={state}
              type="button"
              onClick={() => onDemoStateChange(state)}
            >
              {state[0].toUpperCase() + state.slice(1)}
            </button>
          ))}
        </div>
        {themeControl ? (
          <div aria-label="Prototype theme" className="ha-vacuum-scheduler-ux-demo-control-group">
            <span>Theme</span>
            {(['light', 'dark'] satisfies StoryTheme[]).map((nextTheme) => (
              <button
                aria-pressed={previewTheme === nextTheme}
                className={`ha-vacuum-scheduler-action-button${previewTheme === nextTheme ? ' ha-vacuum-scheduler-selected' : ''}`}
                key={nextTheme}
                type="button"
                onClick={() => {
                  setPreviewTheme(nextTheme);
                  stageRef.current
                    ?.closest('[data-ha-theme]')
                    ?.setAttribute('data-ha-theme', nextTheme);
                  themeControl.onChange(nextTheme);
                }}
              >
                <ha-icon icon={nextTheme === 'light' ? 'mdi:white-balance-sunny' : 'mdi:weather-night'}></ha-icon>
                {nextTheme[0].toUpperCase() + nextTheme.slice(1)}
              </button>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
};

interface PrototypeCardHeaderProps {
  launchActions?: ReactNode;
  manageLabel?: string;
  onOpenManage?: () => void;
  onOpenSchedule?: () => void;
  onOpenStatus?: () => void;
  subtitle: string;
}

export const PrototypeCardHeader = ({
  launchActions,
  manageLabel = 'Open scheduler details',
  onOpenManage,
  onOpenSchedule,
  onOpenStatus,
  subtitle,
}: PrototypeCardHeaderProps) => {
  const { actions } = useVacuumSchedulerCardStore();
  const enabled = useVacuumSchedulerCardStoreSelector(
    (state) => state.schedulerState?.enabled ?? false,
  );

  return (
    <header className={launchActions ? 'ha-vacuum-scheduler-ux-header-with-launch' : undefined}>
      <div>
        <h2>Vacuum Scheduler</h2>
        <p>{subtitle}</p>
      </div>
      <div className="ha-vacuum-scheduler-ux-header-actions">
        {onOpenStatus ? (
          <button
            aria-label="Open vacuum status"
            className="ha-vacuum-scheduler-room-expand ha-vacuum-scheduler-ux-touch-icon"
            type="button"
            onClick={onOpenStatus}
          >
            <ha-icon icon="mdi:robot-vacuum"></ha-icon>
          </button>
        ) : null}
        {onOpenManage ? (
          <button
            aria-label={manageLabel}
            className="ha-vacuum-scheduler-room-expand ha-vacuum-scheduler-ux-touch-icon"
            type="button"
            onClick={onOpenManage}
          >
            <ha-icon icon="mdi:cog-outline"></ha-icon>
          </button>
        ) : null}
        {onOpenSchedule ? (
          <button
            aria-label="Open schedules"
            className="ha-vacuum-scheduler-room-expand ha-vacuum-scheduler-ux-touch-icon"
            type="button"
            onClick={onOpenSchedule}
          >
            <ha-icon icon="mdi:calendar-clock"></ha-icon>
          </button>
        ) : null}
        <div className="ha-vacuum-scheduler-header-switch">
          <span>Automatic</span>
          <Switch
            ariaLabel="Automatic cleaning"
            checked={enabled}
            onChange={(checked) => void actions.updateGlobal({ enabled: checked })}
          />
        </div>
      </div>
      {launchActions ? (
        <div className="ha-vacuum-scheduler-ux-header-launch-actions">{launchActions}</div>
      ) : null}
    </header>
  );
};

interface PrototypeViewHeaderProps {
  actions?: ReactNode;
  onBack: () => void;
  subtitle?: string;
  title: string;
}

export const PrototypeViewHeader = ({
  actions,
  onBack,
  subtitle,
  title,
}: PrototypeViewHeaderProps) => (
  <div className="ha-vacuum-scheduler-ux-view-head">
    <button
      aria-label="Back"
      className="ha-vacuum-scheduler-room-expand ha-vacuum-scheduler-ux-touch-icon"
      type="button"
      onClick={onBack}
    >
      <ha-icon icon="mdi:arrow-left"></ha-icon>
    </button>
    <div className="ha-vacuum-scheduler-ux-view-head-copy">
      <h3>{title}</h3>
      {subtitle ? <p>{subtitle}</p> : null}
    </div>
    {actions ? <div className="ha-vacuum-scheduler-ux-view-head-actions">{actions}</div> : null}
  </div>
);

interface RoomChoiceListProps {
  rooms: readonly VacuumSchedulerRoom[];
  selectedRoomIds: readonly string[];
  onToggleRoom: (roomId: string) => void;
}

export const RoomChoiceList = ({
  rooms,
  selectedRoomIds,
  onToggleRoom,
}: RoomChoiceListProps) => (
  <div className="ha-vacuum-scheduler-timeline-list">
    {rooms.map((room) => {
      const selected = selectedRoomIds.includes(room.id);
      return (
        <button
          aria-pressed={selected}
          className={`ha-vacuum-scheduler-timeline-item ha-vacuum-scheduler-ux-room-choice${selected ? ' ha-vacuum-scheduler-selected' : ''}`}
          key={room.id}
          type="button"
          onClick={() => onToggleRoom(room.id)}
        >
          <span className="ha-vacuum-scheduler-timeline-main">
            <ha-icon
              className="ha-vacuum-scheduler-timeline-icon"
              icon={room.due ? 'mdi:clock-alert-outline' : 'mdi:floor-plan'}
            ></ha-icon>
            <span className="ha-vacuum-scheduler-timeline-copy">
              <strong>{room.name}</strong>
              <span>{room.due ? 'Due today' : `Every ${room.frequency_days} days`}</span>
            </span>
          </span>
          <ha-icon icon={selected ? 'mdi:check-circle' : 'mdi:circle-outline'}></ha-icon>
        </button>
      );
    })}
  </div>
);

interface PrototypeQueueListProps {
  editable?: boolean;
  onDeferTask?: (taskId: string) => void;
  onEditTask?: (taskId: string) => void;
  onRemoveTask?: (taskId: string) => void;
  onSkipTask?: (taskId: string) => void;
  tasks: readonly PrototypeTask[];
}

export const PrototypeQueueList = ({
  editable = false,
  onDeferTask,
  onEditTask,
  onRemoveTask,
  onSkipTask,
  tasks,
}: PrototypeQueueListProps) => (
  <div className="ha-vacuum-scheduler-timeline-list">
    {tasks.map((task, index) => (
      <div
        className={`ha-vacuum-scheduler-timeline-item${task.status === 'running' ? ' ha-vacuum-scheduler-running' : ''}`}
        key={task.id}
      >
        <div className="ha-vacuum-scheduler-timeline-main">
          <ha-icon
            className="ha-vacuum-scheduler-timeline-icon"
            icon={
              task.status === 'done'
                ? 'mdi:check-circle'
                : task.status === 'running'
                  ? 'mdi:play-circle'
                  : editable
                    ? 'mdi:drag'
                    : 'mdi:circle-outline'
            }
          ></ha-icon>
          <div className="ha-vacuum-scheduler-timeline-copy">
            <strong>{task.roomName}</strong>
            <span>{runSettingsSummary(task.settings)}</span>
            <span>
              Suction {task.settings.suctionLevel}
              {task.settings.mode === 'vacuum' ? '' : ` · Water ${task.settings.waterLevel}`}
            </span>
          </div>
        </div>
        <div className="ha-vacuum-scheduler-timeline-side">
          {task.status === 'running' ? (
            <span className="ha-vacuum-scheduler-timeline-badge">cleaning</span>
          ) : task.status === 'pending' && (onSkipTask || onDeferTask) ? (
            <>
              {onSkipTask ? (
                <button
                  className="ha-vacuum-scheduler-room-mini-action ha-vacuum-scheduler-ux-mini-action"
                  type="button"
                  onClick={() => onSkipTask(task.id)}
                >
                  Skip
                </button>
              ) : null}
              {onDeferTask ? (
                <button
                  className="ha-vacuum-scheduler-room-mini-action ha-vacuum-scheduler-ux-mini-action"
                  type="button"
                  onClick={() => onDeferTask(task.id)}
                >
                  Later
                </button>
              ) : null}
            </>
          ) : null}
          {editable ? (
            <>
              <button
                className="ha-vacuum-scheduler-room-mini-action ha-vacuum-scheduler-ux-mini-action"
                type="button"
                onClick={() => onEditTask?.(task.id)}
              >
                Edit
              </button>
              <button
                aria-label={`Remove ${task.roomName}`}
                className="ha-vacuum-scheduler-room-expand ha-vacuum-scheduler-ux-touch-icon"
                type="button"
                onClick={() => onRemoveTask?.(task.id)}
              >
                <ha-icon icon="mdi:close"></ha-icon>
              </button>
            </>
          ) : task.status === 'pending' && !onSkipTask && !onDeferTask ? (
            <span className="ha-vacuum-scheduler-timeline-detail">{index + 1}</span>
          ) : null}
        </div>
      </div>
    ))}
  </div>
);

interface RunSettingsEditorProps {
  onApply: () => void;
  onBack: () => void;
  onChange: (settings: PrototypeRunSettings) => void;
  settings: PrototypeRunSettings;
  title: string;
}

export const RunSettingsEditor = ({
  onApply,
  onBack,
  onChange,
  settings,
  title,
}: RunSettingsEditorProps) => (
  <>
    <PrototypeViewHeader
      onBack={onBack}
      subtitle="Only this run changes"
      title={title}
    />
    <div className="ha-vacuum-scheduler-ux-settings-grid">
      <div className="ha-vacuum-scheduler-compact-field">
        <span className="ha-vacuum-scheduler-control-label">Mode</span>
        <SegmentedControl<PrototypeRunMode>
          ariaLabel="Cleaning mode"
          className="ha-vacuum-scheduler-ux-touch-segments"
          options={[
            { content: 'Vac', value: 'vacuum' },
            { content: 'Vac + mop', value: 'vacuum_mop' },
            { content: 'Mop', value: 'mop' },
            { content: 'Mop last', value: 'mop_after_vacuum' },
          ]}
          value={settings.mode}
          onChange={(mode) => {
            if (!Array.isArray(mode)) onChange({ ...settings, mode });
          }}
        />
      </div>
      <div className="ha-vacuum-scheduler-compact-field">
        <span className="ha-vacuum-scheduler-control-label">Mop passes</span>
        <SegmentedControl<string>
          ariaLabel="Mop passes"
          className="ha-vacuum-scheduler-ux-touch-segments"
          disabled={settings.mode === 'vacuum'}
          options={([1, 2, 3, 4] satisfies PrototypeMopPasses[]).map((passes) => ({
            content: passes,
            value: String(passes),
          }))}
          value={String(settings.mopPasses)}
          onChange={(passes) => {
            if (passes === '1' || passes === '2' || passes === '3' || passes === '4') {
              const mopPasses: PrototypeMopPasses =
                passes === '1' ? 1 : passes === '2' ? 2 : passes === '3' ? 3 : 4;
              onChange({ ...settings, mopPasses });
            }
          }}
        />
      </div>
      <div className="ha-vacuum-scheduler-compact-field">
        <span className="ha-vacuum-scheduler-control-label">Suction</span>
        <SegmentedControl<string>
          ariaLabel="Suction level"
          className="ha-vacuum-scheduler-ux-touch-segments"
          options={['0', '1', '2', '3'].map((value) => ({ content: value, value }))}
          value={String(settings.suctionLevel)}
          onChange={(level) => {
            if (level === '0' || level === '1' || level === '2' || level === '3') {
              const suctionLevel: 0 | 1 | 2 | 3 =
                level === '0' ? 0 : level === '1' ? 1 : level === '2' ? 2 : 3;
              onChange({ ...settings, suctionLevel });
            }
          }}
        />
      </div>
      <div className="ha-vacuum-scheduler-compact-field">
        <span className="ha-vacuum-scheduler-control-label">Water</span>
        <SegmentedControl<string>
          ariaLabel="Water level"
          className="ha-vacuum-scheduler-ux-touch-segments"
          disabled={settings.mode === 'vacuum'}
          options={['1', '2', '3', '4', '5'].map((value) => ({ content: value, value }))}
          value={String(settings.waterLevel)}
          onChange={(level) => {
            if (
              level === '1' ||
              level === '2' ||
              level === '3' ||
              level === '4' ||
              level === '5'
            ) {
              const waterLevel: 1 | 2 | 3 | 4 | 5 =
                level === '1'
                  ? 1
                  : level === '2'
                    ? 2
                    : level === '3'
                      ? 3
                      : level === '4'
                        ? 4
                        : 5;
              onChange({ ...settings, waterLevel });
            }
          }}
        />
      </div>
    </div>
    <div className="ha-vacuum-scheduler-ux-footer-actions">
      <button
        className="ha-vacuum-scheduler-action-button ha-vacuum-scheduler-ux-primary-action"
        type="button"
        onClick={onApply}
      >
        Apply
      </button>
    </div>
  </>
);

interface PrototypeScheduleViewProps {
  notice?: ReactNode;
  onBack: () => void;
}

export const PrototypeScheduleView = ({ notice, onBack }: PrototypeScheduleViewProps) => (
  <>
    <PrototypeViewHeader onBack={onBack} title="Schedule settings" />
    {notice}
    <ScheduleSection />
  </>
);

interface PrototypeManageViewProps {
  notice?: ReactNode;
  onBack: () => void;
  title?: string;
}

type PrototypeManageTab = 'rooms' | 'preferences' | 'status';

export const PrototypeManageView = ({
  notice,
  onBack,
  title = 'Manage',
}: PrototypeManageViewProps) => {
  const [tab, setTab] = useState<PrototypeManageTab>('rooms');

  return (
    <>
      <PrototypeViewHeader
        onBack={onBack}
        subtitle="Persistent scheduler settings"
        title={title}
      />
      {notice}
      <SegmentedControl<PrototypeManageTab>
        ariaLabel="Scheduler details"
        className="ha-vacuum-scheduler-ux-manage-tabs"
        options={[
          { content: 'Rooms', value: 'rooms' },
          { content: 'Preferences', value: 'preferences' },
          { content: 'Status', value: 'status' },
        ]}
        value={tab}
        onChange={(value) => {
          if (!Array.isArray(value)) setTab(value);
        }}
      />
      {tab === 'rooms' ? (
        <RoomsSection />
      ) : tab === 'preferences' ? (
        <>
          <MopStrategySection />
          <IssueNoticeSection />
        </>
      ) : (
        <VacuumStatusSection />
      )}
    </>
  );
};

interface PrototypeStatusSummaryProps {
  onOpen: () => void;
  stateLabel?: string;
}

export const PrototypeStatusSummary = ({
  onOpen,
  stateLabel = 'Cleaning',
}: PrototypeStatusSummaryProps) => {
  const status = useVacuumSchedulerCardStoreSelector(
    (state) => state.schedulerState?.vacuum_status,
  );

  return (
    <button
      className="ha-vacuum-scheduler-ux-status-summary"
      type="button"
      onClick={onOpen}
    >
      <span>
        <ha-icon icon="mdi:robot-vacuum"></ha-icon>
        <strong>{stateLabel}</strong>
      </span>
      <span>
        <ha-icon icon="mdi:battery"></ha-icon>
        {status?.battery_level === undefined ? 'unknown' : `${status.battery_level}%`}
      </span>
      <span>
        <ha-icon icon="mdi:fan"></ha-icon>
        {status?.mode === 'vacuum_mop'
          ? 'Vacuum + mop'
          : status?.mode === 'mop_after_vacuum'
            ? 'Mop after'
            : status?.mode ?? 'Current mode'}
      </span>
      <ha-icon icon="mdi:chevron-right"></ha-icon>
    </button>
  );
};

interface PrototypeErrorOverlayProps {
  active?: boolean;
  visible: boolean;
  onDismiss: () => void;
  onRetry: () => void;
  onSendHome: () => void;
}

export const PrototypeErrorOverlay = ({
  active = false,
  visible,
  onDismiss,
  onRetry,
  onSendHome,
}: PrototypeErrorOverlayProps) =>
  visible ? (
    <div className="ha-vacuum-scheduler-ux-error-overlay" role="alertdialog" aria-modal="true">
      <ha-icon icon="mdi:alert-circle"></ha-icon>
      <h3>{active ? 'Vacuum needs attention' : 'Scheduler unavailable'}</h3>
      <p>
        {active
          ? 'The main brush is blocked. The queue is paused.'
          : 'Home Assistant could not reach the vacuum scheduler.'}
      </p>
      <div className="ha-vacuum-scheduler-ux-overlay-actions">
        <button
          className="ha-vacuum-scheduler-action-button"
          type="button"
          onClick={onDismiss}
        >
          Dismiss
        </button>
        {active ? (
          <button
            className="ha-vacuum-scheduler-action-button"
            type="button"
            onClick={onSendHome}
          >
            Send home
          </button>
        ) : null}
        <button
          className="ha-vacuum-scheduler-action-button ha-vacuum-scheduler-ux-primary-action"
          type="button"
          onClick={onRetry}
        >
          Retry
        </button>
      </div>
    </div>
  ) : null;

export function usePrototypeRooms(): readonly VacuumSchedulerRoom[] {
  return useVacuumSchedulerCardStoreSelector((state) => state.schedulerState?.rooms ?? []);
}
