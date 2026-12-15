import { useContext, useMemo, useState, type ReactNode } from 'react';
import { Language, useTranslate } from '../i18n';
import QuickClean, { type QuickMode } from './QuickClean';

import { TooltipContainer } from '../components/Tooltip';
import CardHeader from '../components/CardHeader';
import ConfirmationDialog from '../components/ConfirmationDialog';
import InlineErrorNotice from '../components/InlineErrorNotice';
import ViewHeader from '../components/ViewHeader';
import {
  normalizeVacuumSchedulerCardConfig,
  type NormalizedVacuumSchedulerCardConfig,
} from '../card-config';
import { orderVacuumSchedulerRooms } from '../cleaning-plan';
import type {
  CleaningFavorite,
  VacuumSchedulerPlanStep,
  VacuumSchedulerActiveRun,
} from '../domain';
import {
  useVacuumSchedulerCardStore,
  useVacuumSchedulerCardStoreSelector,
} from '../state/vacuum-scheduler-store';
import ActiveRunSection from './ActiveRunSection';
import { PlanEditor, type PlanEditorRequest } from './PlanEditor';
import CleaningPlanSettingsView from './CleaningPlanSettingsView';
import VacuumStatusSection from './VacuumStatusSection';

type CleaningPlanView =
  | { kind: 'main' }
  | { kind: 'settings'; preferences?: boolean }
  | { kind: 'status' }
  | { kind: 'editor'; request: PlanEditorRequest };

interface VacuumSchedulerCardContentProps {
  readonly config?: Readonly<NormalizedVacuumSchedulerCardConfig>;
}

function visibleIssue(message?: string | null) {
  const value = message?.trim();
  return value && !['unknown', 'none', 'no error'].includes(value.toLowerCase())
    ? value
    : undefined;
}

function runLabel(run: VacuumSchedulerActiveRun) {
  switch (run.status) {
    case 'waiting_for_charge':
      return 'Waiting for full charge';
    case 'paused':
    case 'paused_at_home':
      return 'Paused';
    case 'pause_requested':
      return 'Pausing';
    case 'home_requested':
      return 'Returning home';
    case 'resume_requested':
      return 'Resuming';
    case 'running':
      if (run.current_step_id) return 'Cleaning';
      return run.steps.some((step) => step.status === 'pending') ? 'Preparing next' : 'Finishing';
  }
}

const VacuumSchedulerCardContent = ({ config }: VacuumSchedulerCardContentProps) => {
  const t = useTranslate();
  const { actions } = useVacuumSchedulerCardStore();
  const storeConfig = useVacuumSchedulerCardStoreSelector((state) => state.config);
  const schedulerState = useVacuumSchedulerCardStoreSelector((state) => state.schedulerState);
  const loading = useVacuumSchedulerCardStoreSelector((state) => state.loading || state.connecting);
  const errorMessage = useVacuumSchedulerCardStoreSelector(
    (state) => state.errorMessage ?? state.connectionError,
  );
  const normalizedConfig = useMemo(
    () => (config === undefined ? storeConfig : normalizeVacuumSchedulerCardConfig(config)),
    [config, storeConfig],
  );
  const [card, setCard] = useState<HTMLDivElement | null>(null);
  const [view, setView] = useState<CleaningPlanView>({ kind: 'main' });
  const language = useContext(Language);
  const [mode, setMode] = useState<QuickMode>('default');
  const [quickRooms, setQuickRooms] = useState<string[]>([]);
  const [cancelConfirmationOpen, setCancelConfirmationOpen] = useState(false);
  const [dismissedError, setDismissedError] = useState<string | undefined>();
  const schedulerKey =
    schedulerState?.scheduler_id ?? normalizedConfig.selected_scheduler_id ?? 'default';
  const [prevSchedulerKey, setPrevSchedulerKey] = useState(schedulerKey);
  if (prevSchedulerKey !== schedulerKey) {
    setPrevSchedulerKey(schedulerKey);
    setView({ kind: 'main' });
    setCancelConfirmationOpen(false);
    setDismissedError(undefined);
    setQuickRooms([]);
    setMode('default');
  }

  const orderedRooms = orderVacuumSchedulerRooms(
    schedulerState?.rooms ?? [],
    schedulerState?.room_order ?? [],
  );
  const dueIds = new Set(schedulerState?.due_room_ids ?? []);
  const dueRooms = orderedRooms.filter((room) => room.due || dueIds.has(room.id));
  const activeRun = schedulerState?.active_run ?? null;
  const activeRunId = activeRun?.run_id;
  const [prevRunId, setPrevRunId] = useState(activeRunId);
  if (prevRunId !== activeRunId) {
    setPrevRunId(activeRunId);
    setCancelConfirmationOpen(false);
    setQuickRooms([]);
    setMode('default');
  }
  const waitingForCharge = activeRun?.status === 'waiting_for_charge';
  const batteryLabel = schedulerState?.vacuum_status?.battery_level
    ? `${schedulerState.vacuum_status.battery_level}%`
    : t('battery unknown');
  const vacuumError = visibleIssue(schedulerState?.vacuum_status?.error);
  const retryingLowBattery = waitingForCharge && vacuumError?.toLowerCase() === 'low battery';
  const activeError =
    (retryingLowBattery ? undefined : vacuumError) ?? visibleIssue(schedulerState?.last_error);
  const visibleError = visibleIssue(errorMessage) ?? activeError;
  const [prevVisibleError, setPrevVisibleError] = useState(visibleError);
  if (prevVisibleError !== visibleError) {
    setPrevVisibleError(visibleError);
    if (!visibleError) {
      setDismissedError(undefined);
    }
  }
  const errorVisible = visibleError !== undefined && dismissedError !== visibleError;
  const vacuumState = schedulerState?.vacuum_status?.state;
  const statusLabel = errorVisible
    ? 'Needs attention'
    : activeRun
      ? runLabel(activeRun)
      : (vacuumState ?? 'Ready');
  const subtitle = [t(statusLabel), batteryLabel].join(' · ');
  const nextCleanupLabel = schedulerState?.enabled
    ? schedulerState.next_scheduled
      ? new Intl.DateTimeFormat(language, {
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
          month: 'short',
        }).format(new Date(schedulerState.next_scheduled))
      : t('Not scheduled')
    : t('Automation off');
  const scheduleSkippedToday = schedulerState?.dismissed_today;
  const notice: ReactNode = errorVisible ? (
    <InlineErrorNotice
      active={activeRun !== null}
      message={
        activeRun && activeError === visibleError
          ? `${t(visibleError)}. ${t('The queue remains unchanged.')}`
          : t(visibleError)
      }
      title={
        activeError === visibleError
          ? t('Vacuum needs attention')
          : schedulerState
            ? t('Action failed')
            : t('Scheduler unavailable')
      }
      onDismiss={() => {
        if (errorMessage) {
          actions.dismissError();
        }
        setDismissedError(visibleError);
      }}
      onResume={
        activeRun &&
        activeError === visibleError &&
        !loading &&
        activeRun.available_actions.includes('resume')
          ? () => void actions.resumeActiveRun()
          : undefined
      }
      onSendHome={
        !loading && activeRun?.available_actions.includes('home')
          ? () => void actions.sendVacuumHome()
          : undefined
      }
    />
  ) : null;

  const openFavorite = (
    steps: VacuumSchedulerPlanStep[],
    original?: CleaningFavorite,
    fromSettings = false,
  ) => setView({ kind: 'editor', request: { kind: 'favorite', steps, original, fromSettings } });

  const renderSecondaryView = () => {
    if (view.kind === 'status') {
      return (
        <div className="ha-vacuum-scheduler-view-frame">
          <ViewHeader onBack={() => setView({ kind: 'main' })} title={t('Vacuum status')} />
          <div className="ha-vacuum-scheduler-view-scroll">
            {notice}
            <VacuumStatusSection showHeading={false} />
          </div>
        </div>
      );
    }
    if (view.kind === 'settings') {
      return (
        <CleaningPlanSettingsView
          initialTab={view.preferences ? 'preferences' : 'rooms'}
          onEditFavorite={(item) => openFavorite(item.steps, item, true)}
          notice={notice}
          onBack={() => setView({ kind: 'main' })}
        />
      );
    }
    if (view.kind === 'editor') {
      const { request } = view;
      return (
        <PlanEditor
          key={schedulerKey}
          request={request}
          orderedRooms={orderedRooms}
          notice={notice}
          card={card}
          onClose={() =>
            setView(
              request.kind === 'favorite' && request.fromSettings
                ? { kind: 'settings', preferences: true }
                : { kind: 'main' },
            )
          }
        />
      );
    }
    return null;
  };

  return (
    <div
      ref={setCard}
      className="ha-vacuum-scheduler-card ha-vacuum-scheduler-cleaning-plan-card"
      lang={language}
      data-layout-id="card-root"
      data-secondary-view={view.kind === 'main' ? undefined : 'true'}
    >
      <TooltipContainer.Provider value={card}>
        {view.kind === 'main' ? (
          schedulerState ? (
            <>
              <CardHeader
                onOpenSettings={() => setView({ kind: 'settings' })}
                onOpenStatus={() => setView({ kind: 'status' })}
                subtitle={subtitle}
                title={normalizedConfig.title ?? t('Vacuum Scheduler')}
              />
              {notice}
              {activeRun ? (
                <ActiveRunSection
                  onAddRooms={() => setView({ kind: 'editor', request: { kind: 'append' } })}
                  onCancel={() => setCancelConfirmationOpen(true)}
                />
              ) : (
                <QuickClean
                  key={schedulerKey}
                  state={schedulerState}
                  rooms={orderedRooms}
                  dueRooms={dueRooms}
                  selected={quickRooms}
                  mode={mode}
                  busy={loading}
                  onSelect={setQuickRooms}
                  onMode={setMode}
                  onFavorite={openFavorite}
                  onEdit={(steps) =>
                    setView({ kind: 'editor', request: { kind: 'custom', steps } })
                  }
                />
              )}
              {activeRun === null ? (
                <div className="ha-vacuum-scheduler-next-cleanup">
                  <div>
                    <span>{t('Next cleanup')}</span>
                    <strong>{nextCleanupLabel}</strong>
                  </div>
                  {schedulerState.enabled &&
                  schedulerState.next_scheduled &&
                  dueRooms.length > 0 ? (
                    <button
                      className="ha-vacuum-scheduler-action-button"
                      disabled={loading || scheduleSkippedToday}
                      type="button"
                      onClick={() => void actions.dismissToday()}
                    >
                      {scheduleSkippedToday ? t('Skipped today') : t('Skip today')}
                    </button>
                  ) : null}
                </div>
              ) : null}
            </>
          ) : (
            <>
              <CardHeader
                onOpenSettings={() => setView({ kind: 'settings' })}
                onOpenStatus={() => setView({ kind: 'status' })}
                subtitle={t('Scheduler unavailable')}
                title={normalizedConfig.title ?? t('Vacuum Scheduler')}
              />
              {notice}
              <div className="ha-vacuum-scheduler-empty">
                {loading ? t('Loading') : t('Vacuum Scheduler is not configured.')}
              </div>
            </>
          )
        ) : (
          renderSecondaryView()
        )}
      </TooltipContainer.Provider>
      <ConfirmationDialog
        busy={loading}
        cancelLabel={t('Keep cleaning')}
        confirmLabel={t('Cancel cleaning')}
        container={card}
        description={t('The current run will stop and pending queue steps will not be cleaned.')}
        open={cancelConfirmationOpen}
        title={t('Cancel cleaning?')}
        onConfirm={async () => {
          const nextState = await actions.cancelActiveRun();
          if (nextState) {
            setCancelConfirmationOpen(false);
          }
        }}
        onOpenChange={setCancelConfirmationOpen}
      />
    </div>
  );
};

export default VacuumSchedulerCardContent;
