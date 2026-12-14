import { useTranslate } from '../i18n';
import {
  DndContext,
  KeyboardSensor,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core';
import {
  SortableContext,
  arrayMove,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

import type { VacuumSchedulerRunStep } from '../domain';
import {
  useVacuumSchedulerCardStore,
  useVacuumSchedulerCardStoreSelector,
} from '../state/vacuum-scheduler-store';
import {
  cleaningStepSummary,
  mopPassNumber,
  runStepIndicatorIcon,
  runStepStatusLabel,
} from '../vacuum-scheduler-card-view-helpers';

interface ActiveRunSectionProps {
  readonly onAddRooms: () => void;
  readonly onCancel: () => void;
}

interface SortableRunStepRowProps {
  readonly busy: boolean;
  readonly current: boolean;
  readonly onMarkDone: () => void;
  readonly onRemove: () => void;
  readonly onSkip: () => void;
  readonly passNumber: number;
  readonly step: VacuumSchedulerRunStep;
}

const SortableRunStepRow = ({
  busy,
  current,
  onMarkDone,
  onRemove,
  onSkip,
  passNumber,
  step,
}: SortableRunStepRowProps) => {
  const t = useTranslate();
  const editable = step.status === 'pending' && !busy;
  const {
    attributes,
    isDragging,
    listeners,
    setActivatorNodeRef,
    setNodeRef,
    transform,
    transition,
  } = useSortable({ disabled: !editable, id: step.step_id });
  const label =
    step.kind === 'mop'
      ? `${step.room_name} ${t('Mop pass')} ${passNumber}`
      : `${step.room_name} ${t('Vacuum')}`;
  const displayedStatus = current ? 'running' : step.status;

  return (
    <div
      ref={setNodeRef}
      aria-label={`${label}, ${t(runStepStatusLabel(displayedStatus))}`}
      className={`ha-vacuum-scheduler-timeline-item ha-vacuum-scheduler-queue-step${editable ? ' ha-vacuum-scheduler-queue-step-editable' : ''}${current ? ' ha-vacuum-scheduler-running' : ''}`}
      data-dragging={isDragging ? 'true' : undefined}
      role="listitem"
      style={{ transform: CSS.Transform.toString(transform), transition }}
    >
      {editable ? (
        <button
          ref={setActivatorNodeRef}
          aria-label={`${t('Reorder')} ${label}`}
          className="ha-vacuum-scheduler-drag-handle ha-vacuum-scheduler-sort-handle"
          type="button"
          {...attributes}
          {...listeners}
        >
          <ha-icon icon="mdi:drag"></ha-icon>
        </button>
      ) : null}
      <div className="ha-vacuum-scheduler-timeline-main">
        <ha-icon
          className="ha-vacuum-scheduler-timeline-icon"
          icon={runStepIndicatorIcon(displayedStatus)}
        ></ha-icon>
        <div className="ha-vacuum-scheduler-timeline-copy">
          <strong>{step.room_name}</strong>
          <span>{cleaningStepSummary(step, passNumber, t)}</span>
        </div>
      </div>
      <div className="ha-vacuum-scheduler-timeline-side">
        {current ? (
          <div className="ha-vacuum-scheduler-active-step-actions">
            <button
              className="ha-vacuum-scheduler-action-button"
              disabled={busy}
              type="button"
              onClick={onSkip}
            >
              <ha-icon icon="mdi:skip-next"></ha-icon>
              {t('Skip')}
            </button>
            <button
              className="ha-vacuum-scheduler-action-button"
              disabled={busy}
              type="button"
              onClick={onMarkDone}
            >
              <ha-icon icon="mdi:check"></ha-icon>
              {t('Mark done')}
            </button>
          </div>
        ) : editable ? (
          <button
            aria-label={t('Remove {name} from queue', { name: label })}
            className="ha-vacuum-scheduler-icon-button ha-vacuum-scheduler-touch-button"
            type="button"
            onClick={onRemove}
          >
            <ha-icon icon="mdi:close"></ha-icon>
          </button>
        ) : (
          <span
            className={`ha-vacuum-scheduler-timeline-badge ha-vacuum-scheduler-status-${displayedStatus}`}
          >
            {t(runStepStatusLabel(displayedStatus))}
          </span>
        )}
      </div>
    </div>
  );
};

const ActiveRunSection = ({ onAddRooms, onCancel }: ActiveRunSectionProps) => {
  const t = useTranslate();
  const { actions } = useVacuumSchedulerCardStore();
  const schedulerState = useVacuumSchedulerCardStoreSelector((state) => state.schedulerState);
  const loading = useVacuumSchedulerCardStoreSelector((state) => state.loading);
  const activeRun = schedulerState?.active_run ?? null;
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );
  const steps = activeRun?.steps ?? [];
  const pendingStepIds = steps
    .filter((step) => step.status === 'pending')
    .map((step) => step.step_id);
  const completedCount = steps.filter((step) => step.status === 'done').length;
  const vacuumState = schedulerState?.vacuum_status?.state;
  const homeRecoveryAvailable =
    activeRun?.status === 'home_requested' &&
    (vacuumState === 'paused' || vacuumState === 'error' || vacuumState === 'errored');
  const runMutationPending =
    activeRun?.status === 'pause_requested' ||
    activeRun?.status === 'resume_requested' ||
    (activeRun?.status === 'home_requested' && !homeRecoveryAvailable) ||
    activeRun?.status === 'cancel_requested';
  const waitingForCharge = activeRun?.status === 'waiting_for_charge';
  const canResume =
    !waitingForCharge &&
    (homeRecoveryAvailable ||
      activeRun?.status === 'paused' ||
      activeRun?.status === 'paused_at_home' ||
      vacuumState === 'paused' ||
      vacuumState === 'error' ||
      vacuumState === 'errored');
  const returningHome = activeRun?.status === 'home_requested' && !homeRecoveryAvailable;
  const homeActionUnavailable =
    returningHome ||
    activeRun?.status === 'paused_at_home' ||
    (waitingForCharge && (vacuumState === 'docked' || vacuumState === 'charging'));
  const runControlLabel =
    activeRun?.status === 'pause_requested'
      ? 'Pausing'
      : activeRun?.status === 'resume_requested'
        ? 'Resuming'
        : returningHome
          ? 'Returning'
          : activeRun?.status === 'cancel_requested'
            ? 'Cancelling'
            : canResume
              ? 'Resume'
              : 'Pause';
  const runControlIcon =
    activeRun?.status === 'pause_requested'
      ? 'mdi:pause-circle-outline'
      : activeRun?.status === 'resume_requested'
        ? 'mdi:play-circle-outline'
        : returningHome
          ? 'mdi:home-clock'
          : activeRun?.status === 'cancel_requested'
            ? 'mdi:stop-circle-outline'
            : canResume
              ? 'mdi:play'
              : 'mdi:pause';

  if (!activeRun) return null;
  const current = steps.find((step) => step.step_id === activeRun.current_step_id);
  const next = steps.find((step) => step.status === 'pending');
  const docked = vacuumState === 'docked' || vacuumState === 'charging';
  const retryMessage = docked
    ? t('At the dock. Once fully charged, I’ll restart this step.')
    : t('Low battery. I’ll retry this step after docking and fully charging.');

  return (
    <section data-layout-id="current-run">
      <div className="ha-vacuum-scheduler-progress" role="status">
        {waitingForCharge && <p>{retryMessage}</p>}
        {[current, next].map(
          (step) =>
            step && (
              <div key={step.step_id}>
                <span>{step === current ? t('Current step') : t('Up next')}</span>
                <strong>
                  {step.room_name} · {step.kind === 'mop' ? t('Mop') : t('Vacuum')}
                </strong>
              </div>
            ),
        )}
        <progress value={completedCount} max={Math.max(1, steps.length)} />
        <p>{t('{done}/{total} steps done', { done: completedCount, total: steps.length })}</p>
      </div>
      <details className="ha-vacuum-scheduler-queue">
        <summary>{t('Edit queue')}</summary>
        <div className="ha-vacuum-scheduler-section-head-actions">
          <button
            className="ha-vacuum-scheduler-action-button ha-vacuum-scheduler-primary-action"
            disabled={loading || runMutationPending}
            type="button"
            onClick={onAddRooms}
          >
            <ha-icon icon="mdi:playlist-plus"></ha-icon>
            {t('Add rooms')}
          </button>
        </div>
        <DndContext
          collisionDetection={closestCenter}
          sensors={sensors}
          onDragEnd={(event: DragEndEvent) => {
            if (runMutationPending || !event.over || event.active.id === event.over.id) {
              return;
            }
            const oldIndex = pendingStepIds.findIndex((stepId) => stepId === event.active.id);
            const newIndex = pendingStepIds.findIndex((stepId) => stepId === event.over?.id);
            if (oldIndex !== -1 && newIndex !== -1) {
              void actions.reorderPendingSteps(arrayMove(pendingStepIds, oldIndex, newIndex));
            }
          }}
        >
          <SortableContext items={pendingStepIds} strategy={verticalListSortingStrategy}>
            <div
              aria-label={t('Active cleaning queue')}
              className="ha-vacuum-scheduler-timeline-list"
              role="list"
            >
              {steps.map((step, index) => (
                <SortableRunStepRow
                  key={step.step_id}
                  busy={loading || runMutationPending}
                  current={step.step_id === activeRun.current_step_id}
                  passNumber={step.kind === 'mop' ? mopPassNumber(steps, index, step.room_id) : 0}
                  step={step}
                  onMarkDone={() => void actions.markCurrentStepDone(step.step_id)}
                  onRemove={() => void actions.removePendingStep(step.step_id)}
                  onSkip={() => void actions.skipCurrentStep(step.step_id)}
                />
              ))}
            </div>
          </SortableContext>
        </DndContext>
      </details>
      <div className="ha-vacuum-scheduler-footer-actions ha-vacuum-scheduler-flow-actions ha-vacuum-scheduler-run-actions">
        <button
          aria-haspopup="dialog"
          className="ha-vacuum-scheduler-action-button ha-vacuum-scheduler-danger-action"
          disabled={loading || runMutationPending}
          type="button"
          onClick={onCancel}
        >
          <ha-icon icon="mdi:stop-circle-outline"></ha-icon>
          {t('Cancel')}
        </button>
        <button
          className="ha-vacuum-scheduler-action-button"
          disabled={loading || runMutationPending || homeActionUnavailable}
          type="button"
          onClick={() => void actions.sendVacuumHome()}
        >
          <ha-icon icon="mdi:home-map-marker"></ha-icon>
          {homeRecoveryAvailable ? t('Retry home') : t('Home')}
        </button>
        <button
          className="ha-vacuum-scheduler-action-button"
          disabled={loading || runMutationPending}
          type="button"
          onClick={() => void (canResume ? actions.resumeActiveRun() : actions.pauseActiveRun())}
        >
          <ha-icon icon={runControlIcon}></ha-icon>
          {t(runControlLabel)}
        </button>
      </div>
    </section>
  );
};

export default ActiveRunSection;
