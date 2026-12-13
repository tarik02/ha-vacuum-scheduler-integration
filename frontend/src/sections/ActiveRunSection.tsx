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

import { orderVacuumSchedulerRooms } from '../cleaning-plan';
import type { VacuumSchedulerRunStep } from '../domain';
import {
  useVacuumSchedulerCardStore,
  useVacuumSchedulerCardStoreSelector,
} from '../state/vacuum-scheduler-store';
import {
  cleaningStepSummary,
  formatDate,
  mopPassNumber,
  runStepIndicatorIcon,
  runStepStatusLabel,
} from '../vacuum-scheduler-card-view-helpers';

interface ActiveRunSectionProps {
  readonly onAddRooms: () => void;
  readonly onCancel: () => void;
  readonly onCleanCustom: () => void;
  readonly onCleanDue: () => void;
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
    step.kind === 'mop' ? `${step.room_name} mop pass ${passNumber}` : `${step.room_name} vacuum`;
  const displayedStatus = current ? 'running' : step.status;

  return (
    <div
      ref={setNodeRef}
      aria-label={`${label}, ${runStepStatusLabel(displayedStatus)}`}
      className={`ha-vacuum-scheduler-timeline-item ha-vacuum-scheduler-queue-step${editable ? ' ha-vacuum-scheduler-queue-step-editable' : ''}${current ? ' ha-vacuum-scheduler-running' : ''}`}
      data-dragging={isDragging ? 'true' : undefined}
      role="listitem"
      style={{ transform: CSS.Transform.toString(transform), transition }}
    >
      {editable ? (
        <button
          ref={setActivatorNodeRef}
          aria-label={`Reorder ${label}`}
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
          <span>{cleaningStepSummary(step, passNumber)}</span>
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
              Skip
            </button>
            <button
              className="ha-vacuum-scheduler-action-button"
              disabled={busy}
              type="button"
              onClick={onMarkDone}
            >
              <ha-icon icon="mdi:check"></ha-icon>
              Mark done
            </button>
          </div>
        ) : editable ? (
          <button
            aria-label={`Remove ${label} from queue`}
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
            {runStepStatusLabel(displayedStatus)}
          </span>
        )}
      </div>
    </div>
  );
};

const ActiveRunSection = ({
  onAddRooms,
  onCancel,
  onCleanCustom,
  onCleanDue,
}: ActiveRunSectionProps) => {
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
  const dueIds = new Set(schedulerState?.due_room_ids ?? []);
  const dueRooms = orderVacuumSchedulerRooms(
    schedulerState?.rooms ?? [],
    schedulerState?.room_order ?? [],
  ).filter((room) => room.due || dueIds.has(room.id));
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

  if (!activeRun) {
    return (
      <section data-layout-id="current-run">
        <div className="ha-vacuum-scheduler-section-head">
          <h3>Queued</h3>
        </div>
        {dueRooms.length > 0 ? (
          <div className="ha-vacuum-scheduler-timeline-list">
            {dueRooms.map((room) => {
              const stepCount =
                (room.cleaning_mode === 'mop' ? 0 : 1) +
                (room.cleaning_mode === 'vacuum' ? 0 : room.mop_passes);
              return (
                <div
                  className="ha-vacuum-scheduler-timeline-item ha-vacuum-scheduler-queued"
                  key={room.id}
                >
                  <div className="ha-vacuum-scheduler-timeline-main">
                    <ha-icon
                      className="ha-vacuum-scheduler-timeline-icon"
                      icon="mdi:clock-outline"
                    ></ha-icon>
                    <div className="ha-vacuum-scheduler-timeline-copy">
                      <strong>{room.name}</strong>
                      <span>
                        Due {formatDate(room.next_clean)} · {stepCount} step
                        {stepCount === 1 ? '' : 's'}
                      </span>
                    </div>
                  </div>
                  <button
                    className="ha-vacuum-scheduler-action-button"
                    disabled={loading}
                    type="button"
                    onClick={() => void actions.markRoomClean(room)}
                  >
                    <ha-icon icon="mdi:check"></ha-icon>
                    Mark clean
                  </button>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="ha-vacuum-scheduler-empty ha-vacuum-scheduler-clean-state">
            <ha-icon icon="mdi:check-decagram"></ha-icon>
            <strong>Everything is clean</strong>
          </div>
        )}
        <div className="ha-vacuum-scheduler-footer-actions ha-vacuum-scheduler-flow-actions">
          <button
            className="ha-vacuum-scheduler-action-button"
            disabled={loading}
            type="button"
            onClick={onCleanCustom}
          >
            <ha-icon icon="mdi:plus"></ha-icon>
            Custom clean
          </button>
          <button
            className="ha-vacuum-scheduler-action-button ha-vacuum-scheduler-primary-action"
            disabled={loading || dueRooms.length === 0}
            type="button"
            onClick={onCleanDue}
          >
            <ha-icon icon="mdi:robot-vacuum"></ha-icon>
            Clean due rooms
          </button>
        </div>
      </section>
    );
  }

  return (
    <section data-layout-id="current-run">
      <div className="ha-vacuum-scheduler-section-head ha-vacuum-scheduler-active-queue-head">
        <div>
          <h3>Queue</h3>
          <p>
            {completedCount}/{steps.length} steps done
          </p>
        </div>
        <div className="ha-vacuum-scheduler-section-head-actions">
          <button
            className="ha-vacuum-scheduler-action-button ha-vacuum-scheduler-primary-action"
            disabled={loading || runMutationPending}
            type="button"
            onClick={onAddRooms}
          >
            <ha-icon icon="mdi:playlist-plus"></ha-icon>
            Add rooms
          </button>
        </div>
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
            aria-label="Active cleaning queue"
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
      <div className="ha-vacuum-scheduler-footer-actions ha-vacuum-scheduler-flow-actions ha-vacuum-scheduler-run-actions">
        <button
          aria-haspopup="dialog"
          className="ha-vacuum-scheduler-action-button ha-vacuum-scheduler-danger-action"
          disabled={loading || runMutationPending}
          type="button"
          onClick={onCancel}
        >
          <ha-icon icon="mdi:stop-circle-outline"></ha-icon>
          Cancel
        </button>
        <button
          className="ha-vacuum-scheduler-action-button"
          disabled={loading || runMutationPending || homeActionUnavailable}
          type="button"
          onClick={() => void actions.sendVacuumHome()}
        >
          <ha-icon icon="mdi:home-map-marker"></ha-icon>
          {homeRecoveryAvailable ? 'Retry home' : 'Home'}
        </button>
        <button
          className="ha-vacuum-scheduler-action-button"
          disabled={loading || runMutationPending}
          type="button"
          onClick={() => void (canResume ? actions.resumeActiveRun() : actions.pauseActiveRun())}
        >
          <ha-icon icon={runControlIcon}></ha-icon>
          {runControlLabel}
        </button>
      </div>
    </section>
  );
};

export default ActiveRunSection;
