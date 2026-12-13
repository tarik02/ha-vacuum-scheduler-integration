import type { ReactNode } from 'react';
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'preact/hooks';

import CardHeader from '../components/CardHeader';
import ConfirmationDialog from '../components/ConfirmationDialog';
import InlineErrorNotice from '../components/InlineErrorNotice';
import ViewHeader from '../components/ViewHeader';
import {
  normalizeVacuumSchedulerCardConfig,
  type NormalizedVacuumSchedulerCardConfig,
} from '../card-config';
import { orderVacuumSchedulerRooms } from '../cleaning-plan';
import type { VacuumSchedulerPlanStep, VacuumSchedulerRunSource } from '../domain';
import {
  useVacuumSchedulerCardStore,
  useVacuumSchedulerCardStoreSelector,
} from '../state/vacuum-scheduler-store';
import ActiveRunSection from './ActiveRunSection';
import {
  PlanReviewView,
  RoomPickerView,
  TaskSettingsView,
  type CleaningPlanDraftEntry,
} from './CleaningPlanFlowViews';
import CleaningPlanSettingsView from './CleaningPlanSettingsView';
import VacuumStatusSection from './VacuumStatusSection';

type PlanKind = 'append' | Exclude<VacuumSchedulerRunSource, 'scheduled'>;
type RoomPickerIntent = PlanKind | 'plan-add';

type CleaningPlanView =
  | { readonly kind: 'main' }
  | { readonly kind: 'settings' }
  | { readonly kind: 'status' }
  | { readonly intent: RoomPickerIntent; readonly kind: 'room-picker' }
  | { readonly kind: 'plan' }
  | {
      readonly draft: VacuumSchedulerPlanStep;
      readonly draftId: string;
      readonly kind: 'task-settings';
    };

interface VacuumSchedulerCardContentProps {
  readonly config?: Readonly<NormalizedVacuumSchedulerCardConfig>;
  readonly previewExpandedRoomIds?: string[];
  readonly previewSelectedRoomIds?: string[];
}

const VacuumSchedulerCardContent = ({ config }: VacuumSchedulerCardContentProps) => {
  const { actions } = useVacuumSchedulerCardStore();
  const storeConfig = useVacuumSchedulerCardStoreSelector((state) => state.config);
  const selectedSchedulerId = useVacuumSchedulerCardStoreSelector(
    (state) => state.selectedSchedulerId,
  );
  const schedulerState = useVacuumSchedulerCardStoreSelector((state) => state.schedulerState);
  const loading = useVacuumSchedulerCardStoreSelector((state) => state.loading);
  const errorMessage = useVacuumSchedulerCardStoreSelector((state) => state.errorMessage);
  const normalizedConfig = useMemo(
    () => (config === undefined ? storeConfig : normalizeVacuumSchedulerCardConfig(config)),
    [config, storeConfig],
  );
  const cardRef = useRef<HTMLDivElement>(null);
  const draftIdRef = useRef(0);
  const [view, setView] = useState<CleaningPlanView>({ kind: 'main' });
  const [planKind, setPlanKind] = useState<PlanKind>('due');
  const [planEntries, setPlanEntries] = useState<CleaningPlanDraftEntry[]>([]);
  const [selectedRoomIds, setSelectedRoomIds] = useState<string[]>([]);
  const [mainCardMinHeight, setMainCardMinHeight] = useState<number | null>(null);
  const [cancelConfirmationOpen, setCancelConfirmationOpen] = useState(false);
  const [dismissedToday, setDismissedToday] = useState(false);
  const [dismissedError, setDismissedError] = useState<string | undefined>();
  const schedulerKey =
    schedulerState?.scheduler_id ??
    selectedSchedulerId ??
    normalizedConfig.selected_scheduler_id ??
    'default';

  useEffect(() => {
    setView({ kind: 'main' });
    setPlanKind('due');
    setPlanEntries([]);
    setSelectedRoomIds([]);
    setMainCardMinHeight(null);
    setCancelConfirmationOpen(false);
    setDismissedToday(false);
    setDismissedError(undefined);
  }, [schedulerKey]);

  useEffect(() => {
    if (!errorMessage && !schedulerState?.last_error && !schedulerState?.vacuum_status?.error) {
      setDismissedError(undefined);
    }
  }, [errorMessage, schedulerState?.last_error, schedulerState?.vacuum_status?.error]);

  useLayoutEffect(() => {
    if (view.kind !== 'main') {
      return;
    }
    const card = cardRef.current;
    if (!card) {
      return;
    }
    const measure = () => setMainCardMinHeight(card.getBoundingClientRect().height);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(card);
    return () => observer.disconnect();
  }, [view.kind]);

  const orderedRooms = orderVacuumSchedulerRooms(
    schedulerState?.rooms ?? [],
    schedulerState?.room_order ?? [],
  );
  const dueIds = new Set(schedulerState?.due_room_ids ?? []);
  const dueRooms = orderedRooms.filter((room) => room.due || dueIds.has(room.id));
  const activeRun = schedulerState?.active_run ?? null;
  const currentStep = activeRun?.steps.find((step) => step.step_id === activeRun.current_step_id);
  const pendingCount = activeRun?.steps.filter((step) => step.status === 'pending').length ?? 0;
  const batteryLabel = schedulerState?.vacuum_status?.battery_level
    ? `${schedulerState.vacuum_status.battery_level}% battery`
    : 'battery unknown';
  const normalizedErrorMessage = errorMessage?.trim().toLowerCase();
  const visibleErrorMessage =
    normalizedErrorMessage &&
    normalizedErrorMessage !== 'unknown' &&
    normalizedErrorMessage !== 'none' &&
    normalizedErrorMessage !== 'no error'
      ? errorMessage
      : undefined;
  const rawVacuumError = schedulerState?.vacuum_status?.error;
  const normalizedVacuumError = rawVacuumError?.trim().toLowerCase();
  const visibleVacuumError =
    normalizedVacuumError &&
    normalizedVacuumError !== 'unknown' &&
    normalizedVacuumError !== 'none' &&
    normalizedVacuumError !== 'no error'
      ? rawVacuumError
      : undefined;
  const rawSchedulerError = schedulerState?.last_error ?? undefined;
  const normalizedSchedulerError = rawSchedulerError?.trim().toLowerCase();
  const visibleSchedulerError =
    normalizedSchedulerError &&
    normalizedSchedulerError !== 'unknown' &&
    normalizedSchedulerError !== 'none' &&
    normalizedSchedulerError !== 'no error'
      ? rawSchedulerError
      : undefined;
  const activeError = visibleVacuumError ?? visibleSchedulerError;
  const visibleError = visibleErrorMessage ?? activeError;
  const errorVisible = visibleError !== undefined && dismissedError !== visibleError;
  const waitingForCharge = activeRun?.status === 'waiting_for_charge';
  const paused = activeRun?.status === 'paused' || activeRun?.status === 'paused_at_home';
  const vacuumState = schedulerState?.vacuum_status?.state;
  const homeRecoveryAvailable =
    activeRun?.status === 'home_requested' &&
    (vacuumState === 'paused' || vacuumState === 'error' || vacuumState === 'errored');
  const activeRequestPending =
    activeRun?.status === 'pause_requested' ||
    activeRun?.status === 'resume_requested' ||
    (activeRun?.status === 'home_requested' && !homeRecoveryAvailable) ||
    activeRun?.status === 'cancel_requested';
  const canRecoverActiveRun =
    homeRecoveryAvailable ||
    paused ||
    vacuumState === 'paused' ||
    vacuumState === 'error' ||
    vacuumState === 'errored';
  const statusLabel = waitingForCharge
    ? 'Waiting for full charge'
    : errorVisible
      ? 'Needs attention'
      : activeRun
        ? paused
          ? 'Paused'
          : activeRun.status === 'pause_requested'
            ? 'Pausing'
            : activeRun.status === 'home_requested'
              ? 'Returning home'
              : activeRun.status === 'resume_requested'
                ? 'Resuming'
                : activeRun.status === 'cancel_requested'
                  ? 'Cancelling'
                  : currentStep
                    ? 'Cleaning'
                    : pendingCount > 0
                      ? 'Preparing next'
                      : 'Finishing'
        : 'Ready';
  const subtitle = activeRun
    ? `${statusLabel}${currentStep ? ` in ${currentStep.room_name}` : ''} · ${batteryLabel}`
    : undefined;
  const nextCleanupLabel = schedulerState?.enabled
    ? schedulerState.next_scheduled
      ? new Intl.DateTimeFormat(undefined, {
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
          month: 'short',
        }).format(new Date(schedulerState.next_scheduled))
      : 'Not scheduled'
    : 'Automation off';
  const scheduleSkippedToday = schedulerState?.dismissed_today || dismissedToday;

  useEffect(() => {
    setCancelConfirmationOpen(false);
  }, [activeRun?.run_id]);
  const notice: ReactNode = errorVisible ? (
    <InlineErrorNotice
      active={activeRun !== null}
      message={
        activeRun && activeError === visibleError
          ? `${visibleError}. The queue remains unchanged.`
          : visibleError
      }
      title={
        activeRun && activeError === visibleError
          ? 'Vacuum needs attention'
          : 'Scheduler unavailable'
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
        !activeRequestPending &&
        !waitingForCharge &&
        canRecoverActiveRun
          ? () => void actions.resumeActiveRun()
          : undefined
      }
      onSendHome={
        activeRun && !activeRequestPending && activeRun.status !== 'paused_at_home'
          ? () => void actions.sendVacuumHome()
          : undefined
      }
    />
  ) : null;

  const createDraftEntries = (steps: readonly VacuumSchedulerPlanStep[]) =>
    steps.map((step) => {
      draftIdRef.current += 1;
      return { draftId: `plan-step-${draftIdRef.current}`, step };
    });

  const beginRoomPicker = (kind: Exclude<PlanKind, 'append'>) => {
    setPlanKind(kind);
    setPlanEntries([]);
    setSelectedRoomIds(kind === 'due' ? dueRooms.map((room) => room.id) : []);
    setView({ intent: kind, kind: 'room-picker' });
  };

  const reviewSelectedRooms = async (intent: RoomPickerIntent) => {
    const steps = await actions.previewPlan([...selectedRoomIds]);
    if (steps.length === 0) {
      return;
    }
    const nextEntries = createDraftEntries(steps);
    if (intent === 'plan-add') {
      setPlanEntries((current) => [...current, ...nextEntries]);
    } else {
      setPlanKind(intent);
      setPlanEntries(nextEntries);
    }
    setSelectedRoomIds([]);
    setView({ kind: 'plan' });
  };

  const addMopPass = (draftId: string) => {
    setPlanEntries((current) => {
      const entryIndex = current.findIndex((entry) => entry.draftId === draftId);
      if (entryIndex === -1) {
        return current;
      }
      const entry = current[entryIndex];
      const mopPassCount = current.filter(
        (candidate) =>
          candidate.step.kind === 'mop' && candidate.step.room_id === entry.step.room_id,
      ).length;
      if (mopPassCount >= 2) {
        return current;
      }
      const room = orderedRooms.find((candidate) => candidate.id === entry.step.room_id);
      if (!room) {
        return current;
      }
      draftIdRef.current += 1;
      const next = [...current];
      next.splice(entryIndex + 1, 0, {
        draftId: `plan-step-${draftIdRef.current}`,
        step: {
          kind: 'mop',
          room_id: entry.step.room_id,
          water_volume: entry.step.kind === 'mop' ? entry.step.water_volume : room.water_volume,
        },
      });
      return next;
    });
  };

  const submitPlan = async () => {
    const steps = planEntries.map((entry) => entry.step);
    const nextState =
      planKind === 'append'
        ? await actions.appendSteps(steps)
        : await actions.startPlan(planKind, steps);
    if (nextState) {
      setPlanEntries([]);
      setSelectedRoomIds([]);
      setView({ kind: 'main' });
    }
  };

  const renderSecondaryView = () => {
    if (view.kind === 'status') {
      return (
        <div className="ha-vacuum-scheduler-view-frame">
          <ViewHeader onBack={() => setView({ kind: 'main' })} title="Vacuum status" />
          <div className="ha-vacuum-scheduler-view-scroll">
            {notice}
            <VacuumStatusSection showHeading={false} />
          </div>
        </div>
      );
    }
    if (view.kind === 'settings') {
      return <CleaningPlanSettingsView notice={notice} onBack={() => setView({ kind: 'main' })} />;
    }
    if (view.kind === 'room-picker') {
      const currentPlanRoomIds = planEntries.reduce<string[]>(
        (roomIds, entry) =>
          roomIds.includes(entry.step.room_id) ? roomIds : [...roomIds, entry.step.room_id],
        [],
      );
      const activeRoomIds =
        activeRun?.steps.reduce<string[]>(
          (roomIds, step) =>
            roomIds.includes(step.room_id) ? roomIds : [...roomIds, step.room_id],
          [],
        ) ?? [];
      const excludedRoomIds =
        view.intent === 'plan-add'
          ? [...new Set([...currentPlanRoomIds, ...(planKind === 'append' ? activeRoomIds : [])])]
          : view.intent === 'append'
            ? activeRoomIds
            : [];
      return (
        <RoomPickerView
          busy={loading}
          excludedRoomIds={excludedRoomIds}
          notice={notice}
          rooms={orderedRooms}
          selectedRoomIds={selectedRoomIds}
          title={
            view.intent === 'append'
              ? 'Add rooms to queue'
              : view.intent === 'plan-add'
                ? 'Add rooms to plan'
                : view.intent === 'due'
                  ? 'Clean due rooms'
                  : 'Custom clean'
          }
          onBack={() => {
            setSelectedRoomIds([]);
            setView(view.intent === 'plan-add' ? { kind: 'plan' } : { kind: 'main' });
          }}
          onReview={() => void reviewSelectedRooms(view.intent)}
          onSelectedRoomIdsChange={setSelectedRoomIds}
        />
      );
    }
    if (view.kind === 'task-settings') {
      const roomName =
        orderedRooms.find((room) => room.id === view.draft.room_id)?.name ?? view.draft.room_id;
      return (
        <TaskSettingsView
          draft={view.draft}
          notice={notice}
          roomName={roomName}
          onApply={() => {
            setPlanEntries((current) =>
              current.map((entry) =>
                entry.draftId === view.draftId ? { ...entry, step: view.draft } : entry,
              ),
            );
            setView({ kind: 'plan' });
          }}
          onBack={() => setView({ kind: 'plan' })}
          onChange={(draft) => setView({ ...view, draft })}
        />
      );
    }
    if (view.kind === 'plan') {
      return (
        <PlanReviewView
          busy={loading}
          entries={planEntries}
          notice={notice}
          rooms={orderedRooms}
          submitLabel={planKind === 'append' ? 'Add to queue' : 'Start cleaning'}
          title={
            planKind === 'append'
              ? 'Add to queue'
              : planKind === 'due'
                ? 'Due cleaning plan'
                : 'Custom cleaning plan'
          }
          onAddMopPass={addMopPass}
          onAddRooms={() => {
            setSelectedRoomIds([]);
            setView({ intent: 'plan-add', kind: 'room-picker' });
          }}
          onBack={() => {
            setSelectedRoomIds(
              planEntries.reduce<string[]>(
                (roomIds, entry) =>
                  roomIds.includes(entry.step.room_id) ? roomIds : [...roomIds, entry.step.room_id],
                [],
              ),
            );
            setView({ intent: planKind, kind: 'room-picker' });
          }}
          onEdit={(entry) =>
            setView({ draft: entry.step, draftId: entry.draftId, kind: 'task-settings' })
          }
          onRemove={(draftId) =>
            setPlanEntries((current) => current.filter((entry) => entry.draftId !== draftId))
          }
          onReorder={(draftIds) => {
            const entriesById = new Map(planEntries.map((entry) => [entry.draftId, entry]));
            setPlanEntries(
              draftIds.flatMap((draftId) => {
                const entry = entriesById.get(draftId);
                return entry ? [entry] : [];
              }),
            );
          }}
          onSubmit={() => void submitPlan()}
        />
      );
    }
    return null;
  };

  return (
    <div
      ref={cardRef}
      className="ha-vacuum-scheduler-card ha-vacuum-scheduler-cleaning-plan-card"
      data-layout-id="card-root"
      data-secondary-view={view.kind === 'main' ? undefined : 'true'}
      style={
        view.kind === 'main' || mainCardMinHeight === null
          ? undefined
          : { minHeight: `${mainCardMinHeight}px` }
      }
    >
      {view.kind === 'main' ? (
        schedulerState ? (
          <>
            <CardHeader
              onOpenSettings={() => setView({ kind: 'settings' })}
              onOpenStatus={() => setView({ kind: 'status' })}
              subtitle={subtitle}
              title={normalizedConfig.title ?? 'Vacuum Scheduler'}
            />
            {notice}
            <div className="ha-vacuum-scheduler-plan-summary">
              <span>
                <ha-icon
                  icon={
                    errorVisible
                      ? 'mdi:alert-circle-outline'
                      : activeRun
                        ? 'mdi:robot-vacuum'
                        : 'mdi:check-circle-outline'
                  }
                ></ha-icon>
                <strong>{statusLabel}</strong>
              </span>
              <span>
                {activeRun
                  ? `${pendingCount} queued`
                  : `${schedulerState.vacuum_status?.state ?? 'Idle'} · ${batteryLabel}`}
              </span>
            </div>
            <ActiveRunSection
              onAddRooms={() => {
                setPlanKind('append');
                setPlanEntries([]);
                setSelectedRoomIds([]);
                setView({ intent: 'append', kind: 'room-picker' });
              }}
              onCancel={() => setCancelConfirmationOpen(true)}
              onCleanCustom={() => beginRoomPicker('custom')}
              onCleanDue={() => beginRoomPicker('due')}
            />
            {activeRun === null ? (
              <div className="ha-vacuum-scheduler-next-cleanup">
                <div>
                  <span>Next cleanup</span>
                  <strong>{nextCleanupLabel}</strong>
                </div>
                {schedulerState.enabled && schedulerState.next_scheduled && dueRooms.length > 0 ? (
                  <button
                    className="ha-vacuum-scheduler-action-button"
                    disabled={loading || scheduleSkippedToday}
                    type="button"
                    onClick={() => {
                      void actions.dismissToday().then((nextState) => {
                        if (nextState) {
                          setDismissedToday(true);
                        }
                      });
                    }}
                  >
                    {scheduleSkippedToday ? 'Skipped today' : 'Skip today'}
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
              subtitle="Scheduler unavailable"
              title={normalizedConfig.title ?? 'Vacuum Scheduler'}
            />
            {notice}
            <div className="ha-vacuum-scheduler-empty">
              {loading ? 'Loading' : 'Vacuum Scheduler is not configured.'}
            </div>
          </>
        )
      ) : (
        renderSecondaryView()
      )}
      <ConfirmationDialog
        busy={loading}
        confirmLabel="Cancel cleaning"
        container={cardRef.current}
        description="The current run will stop and pending queue steps will not be cleaned."
        open={cancelConfirmationOpen}
        title="Cancel cleaning?"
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
