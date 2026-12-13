import { useLayoutEffect, useRef, useState } from 'preact/hooks';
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

import SegmentedControl from '../../src/components/SegmentedControl';
import type { VacuumSchedulerRoom } from '../../src/domain';
import VacuumStatusSection from '../../src/sections/VacuumStatusSection';
import {
  useVacuumSchedulerCardStore,
  useVacuumSchedulerCardStoreSelector,
} from '../../src/state/vacuum-scheduler-store';
import { formatDate } from '../../src/vacuum-scheduler-card-view-helpers';
import type { StoryTheme } from '../support/story-themes';
import {
  CleaningPlanSettingsView,
  type MopPassCount,
} from './cleaning-plan-settings-view';
import {
  PrototypeCardHeader,
  PrototypeStage,
  PrototypeViewHeader,
  usePrototypeRooms,
} from './prototype-shared';
import type { PrototypeDemoState } from './prototype-types';

type VacuumRepeats = 1 | 2 | 3 | 4;
type PlanStatus = 'pending' | 'running' | 'done';
type RoomPickerIntent = 'append' | 'custom' | 'due' | 'plan-add';

type PlanTask =
  | {
      id: string;
      kind: 'vacuum';
      repeats: VacuumRepeats;
      roomId: string;
      roomName: string;
      status: PlanStatus;
      suction: 0 | 1 | 2 | 3;
    }
  | {
      id: string;
      kind: 'mop';
      roomId: string;
      roomName: string;
      status: PlanStatus;
      water: 1 | 2 | 3 | 4 | 5;
    };

type EditablePlan =
  | { kind: 'due'; tasks: PlanTask[] }
  | { kind: 'custom'; tasks: PlanTask[] }
  | { kind: 'append'; tasks: PlanTask[] };

type CleaningPlanView =
  | { kind: 'main' }
  | { kind: 'settings' }
  | { kind: 'status' }
  | { intent: RoomPickerIntent; kind: 'room-picker' }
  | { kind: 'plan' }
  | { draft: PlanTask; kind: 'task-settings'; taskId: string };

type CleaningPlanRunState = Exclude<PrototypeDemoState, 'error'>;

const mopPassesFromRooms = (
  rooms: readonly VacuumSchedulerRoom[],
): Record<string, MopPassCount> =>
  rooms.reduce<Record<string, MopPassCount>>((counts, room) => {
    const passes: MopPassCount = room.repeats > 1 ? 2 : 1;
    return { ...counts, [room.id]: passes };
  }, {});

const tasksFromRooms = (
  rooms: readonly VacuumSchedulerRoom[],
  mopPassesByRoomId: Readonly<Record<string, MopPassCount>>,
): PlanTask[] =>
  rooms.flatMap((room) => {
    const repeats: VacuumRepeats =
      room.repeats === 2 ? 2 : room.repeats === 3 ? 3 : room.repeats === 4 ? 4 : 1;
    const suction: 0 | 1 | 2 | 3 =
      room.suction_level === 0
        ? 0
        : room.suction_level === 1
          ? 1
          : room.suction_level === 3
            ? 3
            : 2;
    const water: 1 | 2 | 3 | 4 | 5 =
      room.water_volume === 1
        ? 1
        : room.water_volume === 2
          ? 2
          : room.water_volume === 3
            ? 3
            : room.water_volume === 4
              ? 4
              : 5;
    const roomTasks: PlanTask[] = [];

    if (room.cleaning_mode !== 'mop') {
      roomTasks.push({
        id: `${room.id}-vacuum`,
        kind: 'vacuum',
        repeats,
        roomId: room.id,
        roomName: room.name,
        status: 'pending',
        suction,
      });
    }
    if (room.cleaning_mode !== 'vacuum') {
      for (let pass = 1; pass <= mopPassesByRoomId[room.id]; pass += 1) {
        roomTasks.push({
          id: `${room.id}-mop-${pass}`,
          kind: 'mop',
          roomId: room.id,
          roomName: room.name,
          status: 'pending',
          water,
        });
      }
    }

    return roomTasks;
  });

const mopPassNumber = (
  tasks: readonly PlanTask[],
  taskIndex: number,
  roomId: string,
): number =>
  tasks
    .slice(0, taskIndex + 1)
    .filter((task) => task.kind === 'mop' && task.roomId === roomId).length;

const taskSummary = (task: PlanTask, passNumber: number): string =>
  task.kind === 'vacuum'
    ? `Vacuum ×${task.repeats} · suction ${task.suction}`
    : `Mop pass ${passNumber} · water ${task.water}`;

interface SortableRoomRowProps {
  mopPasses: MopPassCount;
  onRemove: () => void;
  position: number;
  room: VacuumSchedulerRoom;
}

const SortableRoomRow = ({
  mopPasses,
  onRemove,
  position,
  room,
}: SortableRoomRowProps) => {
  const { attributes, listeners, setActivatorNodeRef, setNodeRef, transform, transition } =
    useSortable({ id: room.id });
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      aria-label={`${room.name}, cleaning position ${position}`}
      className="ha-vacuum-scheduler-timeline-item ha-vacuum-scheduler-ux-selected-room-row"
      role="listitem"
      style={style}
    >
      <button
        ref={setActivatorNodeRef}
        aria-label={`Reorder ${room.name}`}
        className="ha-vacuum-scheduler-drag-handle ha-vacuum-scheduler-ux-sort-handle"
        type="button"
        {...attributes}
        {...listeners}
      >
        <ha-icon icon="mdi:drag"></ha-icon>
      </button>
      <div className="ha-vacuum-scheduler-timeline-copy">
        <strong>{room.name}</strong>
        <span>
          {room.cleaning_mode === 'vacuum'
            ? `Vacuum · repeat ×${room.repeats}`
            : room.cleaning_mode === 'mop'
              ? `${mopPasses} mop pass${mopPasses === 1 ? '' : 'es'}`
              : `Vacuum + ${mopPasses} mop pass${mopPasses === 1 ? '' : 'es'}`}
        </span>
      </div>
      <button
        aria-label={`Remove ${room.name} from cleaning order`}
        className="ha-vacuum-scheduler-room-expand ha-vacuum-scheduler-ux-touch-icon"
        type="button"
        onClick={onRemove}
      >
        <ha-icon icon="mdi:close"></ha-icon>
      </button>
    </div>
  );
};

interface SortablePlanTaskRowProps {
  canAddMopPass: boolean;
  onAddMopPass: () => void;
  onEdit: () => void;
  onRemove: () => void;
  passNumber: number;
  task: PlanTask;
}

const SortablePlanTaskRow = ({
  canAddMopPass,
  onAddMopPass,
  onEdit,
  onRemove,
  passNumber,
  task,
}: SortablePlanTaskRowProps) => {
  const { attributes, listeners, setActivatorNodeRef, setNodeRef, transform, transition } =
    useSortable({ id: task.id });
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };
  const taskLabel =
    task.kind === 'mop'
      ? `${task.roomName} mop pass ${passNumber}`
      : `${task.roomName} vacuum`;

  return (
    <div
      ref={setNodeRef}
      aria-label={taskLabel}
      className="ha-vacuum-scheduler-timeline-item ha-vacuum-scheduler-ux-plan-task"
      role="listitem"
      style={style}
    >
      <button
        ref={setActivatorNodeRef}
        aria-label={`Reorder ${taskLabel}`}
        className="ha-vacuum-scheduler-drag-handle ha-vacuum-scheduler-ux-sort-handle"
        type="button"
        {...attributes}
        {...listeners}
      >
        <ha-icon icon="mdi:drag"></ha-icon>
      </button>
      <div className="ha-vacuum-scheduler-timeline-main">
        <ha-icon
          className="ha-vacuum-scheduler-timeline-icon"
          icon={task.kind === 'vacuum' ? 'mdi:robot-vacuum' : 'mdi:water'}
        ></ha-icon>
        <div className="ha-vacuum-scheduler-timeline-copy">
          <strong>{task.roomName}</strong>
          <span>{taskSummary(task, passNumber)}</span>
        </div>
      </div>
      <div className="ha-vacuum-scheduler-timeline-side">
        {canAddMopPass ? (
          <button
            aria-label={
              task.kind === 'vacuum'
                ? `Add ${task.roomName} mop pass`
                : `Add another ${task.roomName} mop pass`
            }
            className="ha-vacuum-scheduler-room-expand ha-vacuum-scheduler-ux-touch-icon"
            type="button"
            onClick={onAddMopPass}
          >
            <ha-icon icon={task.kind === 'vacuum' ? 'mdi:water' : 'mdi:plus'}></ha-icon>
          </button>
        ) : null}
        <button
          aria-label={`Edit ${taskLabel}`}
          className="ha-vacuum-scheduler-room-expand ha-vacuum-scheduler-ux-touch-icon"
          type="button"
          onClick={onEdit}
        >
          <ha-icon icon="mdi:tune"></ha-icon>
        </button>
        <button
          aria-label={`Remove ${taskLabel}`}
          className="ha-vacuum-scheduler-room-expand ha-vacuum-scheduler-ux-touch-icon"
          type="button"
          onClick={onRemove}
        >
          <ha-icon icon="mdi:close"></ha-icon>
        </button>
      </div>
    </div>
  );
};

interface SortableQueueTaskRowProps {
  onRemove: () => void;
  passNumber: number;
  task: PlanTask;
}

const SortableQueueTaskRow = ({
  onRemove,
  passNumber,
  task,
}: SortableQueueTaskRowProps) => {
  const editable = task.status === 'pending';
  const {
    attributes,
    isDragging,
    listeners,
    setActivatorNodeRef,
    setNodeRef,
    transform,
    transition,
  } = useSortable({ disabled: !editable, id: task.id });
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };
  const taskLabel =
    task.kind === 'mop'
      ? `${task.roomName} mop pass ${passNumber}`
      : `${task.roomName} vacuum`;

  return (
    <div
      ref={setNodeRef}
      aria-label={`${taskLabel}, ${task.status === 'running' ? 'cleaning' : task.status}`}
      className={`ha-vacuum-scheduler-timeline-item ha-vacuum-scheduler-ux-queue-task${editable ? ' ha-vacuum-scheduler-ux-queue-task-editable' : ''}${task.status === 'running' ? ' ha-vacuum-scheduler-running' : ''}`}
      data-dragging={isDragging ? 'true' : undefined}
      role="listitem"
      style={style}
    >
      {editable ? (
        <button
          ref={setActivatorNodeRef}
          aria-label={`Reorder ${taskLabel}`}
          className="ha-vacuum-scheduler-drag-handle ha-vacuum-scheduler-ux-sort-handle"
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
          icon={
            task.status === 'done'
              ? 'mdi:check-circle'
              : task.status === 'running'
                ? 'mdi:play-circle'
                : task.kind === 'vacuum'
                  ? 'mdi:robot-vacuum'
                  : 'mdi:water'
          }
        ></ha-icon>
        <div className="ha-vacuum-scheduler-timeline-copy">
          <strong>{task.roomName}</strong>
          <span>{taskSummary(task, passNumber)}</span>
        </div>
      </div>
      <div className="ha-vacuum-scheduler-timeline-side">
        {editable ? (
          <button
            aria-label={`Remove ${taskLabel} from queue`}
            className="ha-vacuum-scheduler-room-expand ha-vacuum-scheduler-ux-touch-icon"
            type="button"
            onClick={onRemove}
          >
            <ha-icon icon="mdi:close"></ha-icon>
          </button>
        ) : (
          <span className="ha-vacuum-scheduler-timeline-badge">
            {task.status === 'running' ? 'cleaning' : task.status}
          </span>
        )}
      </div>
    </div>
  );
};

interface InlinePlanErrorProps {
  active: boolean;
  onDismiss: () => void;
  onRetry: () => void;
  onSendHome: () => void;
}

const InlinePlanError = ({
  active,
  onDismiss,
  onRetry,
  onSendHome,
}: InlinePlanErrorProps) => (
  <div className="ha-vacuum-scheduler-ux-inline-error" role="alert">
    <div className="ha-vacuum-scheduler-ux-inline-error-copy">
      <ha-icon icon="mdi:alert-circle"></ha-icon>
      <div>
        <strong>{active ? 'Main brush blocked' : 'Scheduler unavailable'}</strong>
        <span>
          {active
            ? 'The queue is paused. Remaining steps are unchanged.'
            : 'Home Assistant could not reach the scheduler.'}
        </span>
      </div>
    </div>
    <div className="ha-vacuum-scheduler-ux-inline-error-actions">
      <button className="ha-vacuum-scheduler-action-button" type="button" onClick={onDismiss}>
        Dismiss
      </button>
      {active ? (
        <button className="ha-vacuum-scheduler-action-button" type="button" onClick={onSendHome}>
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
);

interface CleaningPlanPrototypeProps {
  readonly onThemeChange: (theme: StoryTheme) => void;
  readonly theme: StoryTheme;
}

const CleaningPlanPrototype = ({ onThemeChange, theme }: CleaningPlanPrototypeProps) => {
  const rooms = usePrototypeRooms();
  const dueRooms = rooms.filter((room) => room.due);
  const { actions } = useVacuumSchedulerCardStore();
  const vacuumStatus = useVacuumSchedulerCardStoreSelector(
    (state) => state.schedulerState?.vacuum_status,
  );
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );
  const extraMopPassId = useRef(0);
  const queueAdditionId = useRef(0);
  const cardRef = useRef<HTMLDivElement>(null);
  const [mopPassesByRoomId, setMopPassesByRoomId] = useState<
    Record<string, MopPassCount>
  >(() => mopPassesFromRooms(rooms));
  const [queueTasks, setQueueTasks] = useState<PlanTask[]>(() =>
    tasksFromRooms(dueRooms, mopPassesFromRooms(rooms)),
  );
  const [editablePlan, setEditablePlan] = useState<EditablePlan>(() => ({
    kind: 'due',
    tasks: tasksFromRooms(dueRooms, mopPassesFromRooms(rooms)),
  }));
  const [selectedRoomIds, setSelectedRoomIds] = useState<string[]>([]);
  const [settingsRoomOrder, setSettingsRoomOrder] = useState<string[]>(() =>
    rooms.map((room) => room.id),
  );
  const [runState, setRunState] = useState<CleaningPlanRunState>('idle');
  const [errorVisible, setErrorVisible] = useState(false);
  const [paused, setPaused] = useState(false);
  const [cancelConfirmationVisible, setCancelConfirmationVisible] = useState(false);
  const [view, setView] = useState<CleaningPlanView>({ kind: 'main' });
  const [mainCardMinHeight, setMainCardMinHeight] = useState<number | null>(null);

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

  const currentTask = queueTasks.find((task) => task.status === 'running');
  const completedCount = queueTasks.filter((task) => task.status === 'done').length;
  const pendingCount = queueTasks.filter((task) => task.status === 'pending').length;
  const selectedRoomsInOrder = rooms
    .filter((room) => selectedRoomIds.includes(room.id))
    .sort(
      (firstRoom, secondRoom) =>
        selectedRoomIds.indexOf(firstRoom.id) - selectedRoomIds.indexOf(secondRoom.id),
    );
  const availableRooms = rooms.filter(
    (room) =>
      !selectedRoomIds.includes(room.id) &&
      !(
        view.kind === 'room-picker' &&
        ((view.intent === 'plan-add' &&
          editablePlan.tasks.some((task) => task.roomId === room.id)) ||
          (view.intent === 'append' && queueTasks.some((task) => task.roomId === room.id)))
      ),
  );
  const batteryLabel =
    vacuumStatus?.battery_level === undefined
      ? 'battery unknown'
      : `${vacuumStatus.battery_level}% battery`;
  const idleVacuumState =
    vacuumStatus?.dock_status === 'docked' ? 'Docked' : (vacuumStatus?.state ?? 'Idle');
  const resetDuePlan = () => {
    const tasks = tasksFromRooms(dueRooms, mopPassesByRoomId);
    setEditablePlan({ kind: 'due', tasks });
    setQueueTasks(tasks);
  };
  const errorNotice = errorVisible ? (
    <InlinePlanError
      active={runState === 'active'}
      onDismiss={() => setErrorVisible(false)}
      onRetry={() => {
        if (runState === 'active') {
          void actions.resumeActiveRun();
          setPaused(false);
        }
        setErrorVisible(false);
      }}
      onSendHome={() => {
        void actions.sendVacuumHome();
        setRunState('idle');
        setPaused(false);
        setErrorVisible(false);
        setView({ kind: 'main' });
        resetDuePlan();
      }}
    />
  ) : null;

  return (
    <PrototypeStage
      demoState={errorVisible ? 'error' : runState}
      themeControl={{ onChange: onThemeChange, theme }}
      onDemoStateChange={(state) => {
        setCancelConfirmationVisible(false);
        if (state === 'error') {
          if (runState === 'active') {
            void actions.pauseActiveRun();
            setPaused(true);
          }
          setErrorVisible(true);
          return;
        }
        setErrorVisible(false);
        setPaused(false);
        setRunState(state);
        setView({ kind: 'main' });
        if (state === 'idle') {
          resetDuePlan();
          return;
        }
        setQueueTasks((current) =>
          current.map((task, index) => ({
            ...task,
            status: index === 0 ? 'done' : index === 1 ? 'running' : 'pending',
          })),
        );
      }}
    >
      <div
        ref={cardRef}
        className="ha-vacuum-scheduler-card ha-vacuum-scheduler-card-ux"
        data-layout-id="card-root"
        data-ux-composition="cleaning-plan"
        data-view-min-height={
          view.kind === 'main' || mainCardMinHeight === null ? undefined : 'true'
        }
        style={
          view.kind === 'main' || mainCardMinHeight === null
            ? undefined
            : { minHeight: `${mainCardMinHeight}px` }
        }
      >
        {view.kind === 'status' ? (
          <div className="ha-vacuum-scheduler-ux-view-frame">
            <PrototypeViewHeader
              onBack={() => setView({ kind: 'main' })}
              title="Vacuum status"
            />
            <div className="ha-vacuum-scheduler-ux-view-scroll">
              {errorNotice}
              <VacuumStatusSection showHeading={false} />
            </div>
          </div>
        ) : view.kind === 'settings' ? (
          <CleaningPlanSettingsView
            notice={errorNotice}
            onBack={() => {
              if (runState === 'idle') {
                resetDuePlan();
              }
              setView({ kind: 'main' });
            }}
            onMopPassesChange={(roomId, passes) =>
              setMopPassesByRoomId((current) => ({ ...current, [roomId]: passes }))
            }
            onRoomOrderChange={setSettingsRoomOrder}
            roomOrder={settingsRoomOrder}
          />
        ) : view.kind === 'room-picker' ? (
          <div className="ha-vacuum-scheduler-ux-view-frame">
            <PrototypeViewHeader
              onBack={() => {
                setSelectedRoomIds([]);
                if (view.intent === 'plan-add') {
                  setView({ kind: 'plan' });
                  return;
                }
                if (view.intent === 'custom' || view.intent === 'due') {
                  resetDuePlan();
                }
                setView({ kind: 'main' });
              }}
              title={
                view.intent === 'append'
                  ? 'Add rooms to queue'
                  : view.intent === 'plan-add'
                    ? 'Add rooms to plan'
                    : view.intent === 'due'
                      ? 'Clean due rooms'
                      : 'Custom clean'
              }
            />
            <div className="ha-vacuum-scheduler-ux-view-scroll">
              {errorNotice}
              <section className="ha-vacuum-scheduler-ux-room-picker-section">
              <div className="ha-vacuum-scheduler-section-head">
                <h3>Cleaning order</h3>
              </div>
              {selectedRoomsInOrder.length === 0 ? (
                <div className="ha-vacuum-scheduler-ux-compact-empty">
                  Add rooms below to build the plan
                </div>
              ) : (
                <DndContext
                  collisionDetection={closestCenter}
                  sensors={sensors}
                  onDragEnd={(event: DragEndEvent) => {
                    const { active, over } = event;
                    if (over && active.id !== over.id) {
                      setSelectedRoomIds((current) => {
                        const oldIndex = current.findIndex((roomId) => roomId === active.id);
                        const newIndex = current.findIndex((roomId) => roomId === over.id);
                        return oldIndex === -1 || newIndex === -1
                          ? current
                          : arrayMove(current, oldIndex, newIndex);
                      });
                    }
                  }}
                >
                  <SortableContext
                    items={selectedRoomIds}
                    strategy={verticalListSortingStrategy}
                  >
                    <div
                      aria-label="Selected rooms in cleaning order"
                      className="ha-vacuum-scheduler-timeline-list"
                      role="list"
                    >
                      {selectedRoomsInOrder.map((room, index) => (
                        <SortableRoomRow
                          key={room.id}
                          mopPasses={mopPassesByRoomId[room.id]}
                          position={index + 1}
                          room={room}
                          onRemove={() =>
                            setSelectedRoomIds((current) =>
                              current.filter((roomId) => roomId !== room.id),
                            )
                          }
                        />
                      ))}
                    </div>
                  </SortableContext>
                </DndContext>
              )}
              </section>
              {availableRooms.length > 0 ? (
                <section className="ha-vacuum-scheduler-ux-room-picker-section">
                <div className="ha-vacuum-scheduler-section-head">
                  <h3>Available rooms</h3>
                </div>
                <div className="ha-vacuum-scheduler-timeline-list">
                  {availableRooms.map((room) => {
                    const passes = mopPassesByRoomId[room.id];
                    return (
                      <div
                        className="ha-vacuum-scheduler-timeline-item ha-vacuum-scheduler-ux-available-room-row"
                        key={room.id}
                      >
                        <div className="ha-vacuum-scheduler-timeline-main">
                          <ha-icon
                            className="ha-vacuum-scheduler-timeline-icon"
                            icon="mdi:floor-plan"
                          ></ha-icon>
                          <div className="ha-vacuum-scheduler-timeline-copy">
                            <strong>{room.name}</strong>
                            <span>
                              {room.enabled ? 'Enabled' : 'Schedule off'} ·{' '}
                              {room.cleaning_mode === 'vacuum'
                                ? `Vacuum ×${room.repeats}`
                                : room.cleaning_mode === 'mop'
                                  ? `${passes} mop pass${passes === 1 ? '' : 'es'}`
                                  : `Vacuum + ${passes} mop pass${passes === 1 ? '' : 'es'}`}
                            </span>
                          </div>
                        </div>
                        <button
                          className="ha-vacuum-scheduler-action-button"
                          type="button"
                          onClick={() =>
                            setSelectedRoomIds((current) => [...current, room.id])
                          }
                        >
                          <ha-icon icon="mdi:plus"></ha-icon>
                          Add
                        </button>
                      </div>
                    );
                  })}
                </div>
                </section>
              ) : null}
            </div>
            <div className="ha-vacuum-scheduler-ux-footer-actions ha-vacuum-scheduler-ux-flow-actions">
              <button
                className="ha-vacuum-scheduler-action-button ha-vacuum-scheduler-ux-primary-action"
                disabled={selectedRoomIds.length === 0}
                type="button"
                onClick={() => {
                  const tasks = tasksFromRooms(selectedRoomsInOrder, mopPassesByRoomId);
                  if (view.intent === 'plan-add') {
                    setEditablePlan((current) => ({
                      ...current,
                      tasks: [...current.tasks, ...tasks],
                    }));
                    setSelectedRoomIds([]);
                    setView({ kind: 'plan' });
                    return;
                  }
                  setEditablePlan(
                    view.intent === 'append'
                      ? { kind: 'append', tasks }
                      : view.intent === 'due'
                        ? { kind: 'due', tasks }
                        : { kind: 'custom', tasks },
                  );
                  setView({ kind: 'plan' });
                }}
              >
                Review plan
              </button>
            </div>
          </div>
        ) : view.kind === 'task-settings' ? (
          <div className="ha-vacuum-scheduler-ux-view-frame">
            <PrototypeViewHeader
              onBack={() => setView({ kind: 'plan' })}
              title={`${view.draft.roomName} · ${view.draft.kind === 'vacuum' ? 'Vacuum' : 'Mop pass'}`}
            />
            <div className="ha-vacuum-scheduler-ux-view-scroll">
              {errorNotice}
              <div className="ha-vacuum-scheduler-ux-plan-editor">
              {view.draft.kind === 'vacuum' ? (
                <>
                  <div className="ha-vacuum-scheduler-compact-field">
                    <span className="ha-vacuum-scheduler-control-label">Repeat</span>
                    <SegmentedControl<string>
                      ariaLabel="Vacuum repeat count"
                      className="ha-vacuum-scheduler-ux-touch-segments"
                      options={['1', '2', '3', '4'].map((value) => ({ content: value, value }))}
                      value={String(view.draft.repeats)}
                      onChange={(value) => {
                        if (value === '1' || value === '2' || value === '3' || value === '4') {
                          const repeats: VacuumRepeats =
                            value === '1' ? 1 : value === '2' ? 2 : value === '3' ? 3 : 4;
                          setView((current) =>
                            current.kind === 'task-settings' && current.draft.kind === 'vacuum'
                              ? { ...current, draft: { ...current.draft, repeats } }
                              : current,
                          );
                        }
                      }}
                    />
                  </div>
                  <div className="ha-vacuum-scheduler-compact-field">
                    <span className="ha-vacuum-scheduler-control-label">Suction</span>
                    <SegmentedControl<string>
                      ariaLabel="Vacuum suction"
                      className="ha-vacuum-scheduler-ux-touch-segments"
                      options={['0', '1', '2', '3'].map((value) => ({ content: value, value }))}
                      value={String(view.draft.suction)}
                      onChange={(value) => {
                        if (value === '0' || value === '1' || value === '2' || value === '3') {
                          const suction: 0 | 1 | 2 | 3 =
                            value === '0' ? 0 : value === '1' ? 1 : value === '2' ? 2 : 3;
                          setView((current) =>
                            current.kind === 'task-settings' && current.draft.kind === 'vacuum'
                              ? { ...current, draft: { ...current.draft, suction } }
                              : current,
                          );
                        }
                      }}
                    />
                  </div>
                </>
              ) : (
                <div className="ha-vacuum-scheduler-compact-field">
                  <span className="ha-vacuum-scheduler-control-label">Water</span>
                  <SegmentedControl<string>
                    ariaLabel="Mop water"
                    className="ha-vacuum-scheduler-ux-touch-segments"
                    options={['1', '2', '3', '4', '5'].map((value) => ({ content: value, value }))}
                    value={String(view.draft.water)}
                    onChange={(value) => {
                      if (
                        value === '1' ||
                        value === '2' ||
                        value === '3' ||
                        value === '4' ||
                        value === '5'
                      ) {
                        const water: 1 | 2 | 3 | 4 | 5 =
                          value === '1'
                            ? 1
                            : value === '2'
                              ? 2
                              : value === '3'
                                ? 3
                                : value === '4'
                                  ? 4
                                  : 5;
                        setView((current) =>
                          current.kind === 'task-settings' && current.draft.kind === 'mop'
                            ? { ...current, draft: { ...current.draft, water } }
                            : current,
                        );
                      }
                    }}
                  />
                </div>
              )}
              </div>
            </div>
            <div className="ha-vacuum-scheduler-ux-footer-actions ha-vacuum-scheduler-ux-flow-actions">
              <button
                className="ha-vacuum-scheduler-action-button ha-vacuum-scheduler-ux-primary-action"
                type="button"
                onClick={() => {
                  setEditablePlan((current) => ({
                    ...current,
                    tasks: current.tasks.map((task) =>
                      task.id === view.taskId ? view.draft : task,
                    ),
                  }));
                  setView({ kind: 'plan' });
                }}
              >
                Apply
              </button>
            </div>
          </div>
        ) : view.kind === 'plan' ? (
          <div className="ha-vacuum-scheduler-ux-view-frame">
            <PrototypeViewHeader
              onBack={() => {
                setSelectedRoomIds(
                  editablePlan.tasks.reduce<string[]>(
                    (roomIds, task) =>
                      roomIds.includes(task.roomId) ? roomIds : [...roomIds, task.roomId],
                    [],
                  ),
                );
                setView({ intent: editablePlan.kind, kind: 'room-picker' });
              }}
              title={
                editablePlan.kind === 'due'
                  ? 'Due cleaning plan'
                  : editablePlan.kind === 'append'
                    ? 'Add to queue'
                    : 'Custom cleaning plan'
              }
            />
            <div className="ha-vacuum-scheduler-ux-view-scroll">
              {errorNotice}
              {editablePlan.tasks.length === 0 ? (
              <div className="ha-vacuum-scheduler-ux-compact-empty">
                Plan is empty. Add a room to continue.
              </div>
            ) : (
              <DndContext
                collisionDetection={closestCenter}
                sensors={sensors}
                onDragEnd={(event: DragEndEvent) => {
                  const { active, over } = event;
                  if (over && active.id !== over.id) {
                    setEditablePlan((current) => {
                      const oldIndex = current.tasks.findIndex((task) => task.id === active.id);
                      const newIndex = current.tasks.findIndex((task) => task.id === over.id);
                      return oldIndex === -1 || newIndex === -1
                        ? current
                        : { ...current, tasks: arrayMove(current.tasks, oldIndex, newIndex) };
                    });
                  }
                }}
              >
                <SortableContext
                  items={editablePlan.tasks.map((task) => task.id)}
                  strategy={verticalListSortingStrategy}
                >
                  <div
                    aria-label="Cleaning steps"
                    className="ha-vacuum-scheduler-timeline-list"
                    role="list"
                  >
                    {editablePlan.tasks.map((task, index) => {
                      const passNumber =
                        task.kind === 'mop'
                          ? mopPassNumber(editablePlan.tasks, index, task.roomId)
                          : 0;
                      const mopPassCount = editablePlan.tasks.filter(
                        (item) => item.kind === 'mop' && item.roomId === task.roomId,
                      ).length;
                      return (
                        <SortablePlanTaskRow
                          key={task.id}
                          canAddMopPass={
                            mopPassCount < 2 &&
                            (task.kind === 'mop' || mopPassCount === 0)
                          }
                          passNumber={passNumber}
                          task={task}
                          onAddMopPass={() =>
                            setEditablePlan((current) => {
                              const taskIndex = current.tasks.findIndex(
                                (item) => item.id === task.id,
                              );
                              const currentMopPassCount = current.tasks.filter(
                                (item) => item.kind === 'mop' && item.roomId === task.roomId,
                              ).length;
                              if (taskIndex === -1 || currentMopPassCount >= 2) return current;
                              const nextId = extraMopPassId.current + 1;
                              extraMopPassId.current = nextId;
                              const tasks = [...current.tasks];
                              if (task.kind === 'mop') {
                                tasks.splice(taskIndex + 1, 0, {
                                  ...task,
                                  id: `${task.roomId}-mop-extra-${nextId}`,
                                  status: 'pending',
                                });
                              } else {
                                const room = rooms.find((item) => item.id === task.roomId);
                                if (!room) return current;
                                const water: 1 | 2 | 3 | 4 | 5 =
                                  room.water_volume === 1
                                    ? 1
                                    : room.water_volume === 2
                                      ? 2
                                      : room.water_volume === 3
                                        ? 3
                                        : room.water_volume === 4
                                          ? 4
                                          : 5;
                                tasks.splice(taskIndex + 1, 0, {
                                  id: `${task.roomId}-mop-extra-${nextId}`,
                                  kind: 'mop',
                                  roomId: task.roomId,
                                  roomName: task.roomName,
                                  status: 'pending',
                                  water,
                                });
                              }
                              return { ...current, tasks };
                            })
                          }
                          onEdit={() =>
                            setView({ draft: task, kind: 'task-settings', taskId: task.id })
                          }
                          onRemove={() =>
                            setEditablePlan((current) => ({
                              ...current,
                              tasks: current.tasks.filter((item) => item.id !== task.id),
                            }))
                          }
                        />
                      );
                    })}
                  </div>
                </SortableContext>
              </DndContext>
              )}
            </div>
            <div className="ha-vacuum-scheduler-ux-footer-actions ha-vacuum-scheduler-ux-flow-actions">
              {editablePlan.kind === 'due' ? (
                <button
                  className="ha-vacuum-scheduler-action-button"
                  type="button"
                  onClick={() => {
                    setSelectedRoomIds([]);
                    setView({ intent: 'plan-add', kind: 'room-picker' });
                  }}
                >
                  <ha-icon icon="mdi:plus"></ha-icon>
                  Add rooms
                </button>
              ) : null}
              <button
                className="ha-vacuum-scheduler-action-button ha-vacuum-scheduler-ux-primary-action"
                disabled={editablePlan.tasks.length === 0}
                type="button"
                onClick={() => {
                  if (editablePlan.kind === 'append') {
                    const additionId = queueAdditionId.current + 1;
                    queueAdditionId.current = additionId;
                    setQueueTasks((current) => [
                      ...current,
                      ...editablePlan.tasks.map<PlanTask>((task, index) => ({
                        ...task,
                        id: `${task.id}-addition-${additionId}-${index}`,
                        status: 'pending',
                      })),
                    ]);
                  } else {
                    setQueueTasks(
                      editablePlan.tasks.map((task, index) => ({
                        ...task,
                        status: index === 0 ? 'running' : 'pending',
                      })),
                    );
                    setRunState('active');
                    setPaused(false);
                  }
                  setSelectedRoomIds([]);
                  setView({ kind: 'main' });
                }}
              >
                {editablePlan.kind === 'append' ? 'Add to queue' : 'Start cleaning'}
              </button>
            </div>
          </div>
        ) : (
          <>
            <PrototypeCardHeader
              manageLabel="Open settings"
              onOpenManage={() => setView({ kind: 'settings' })}
              onOpenStatus={() => setView({ kind: 'status' })}
              subtitle={
                errorVisible
                  ? `Needs attention · ${batteryLabel}`
                  : runState === 'active'
                  ? paused
                    ? `Paused in ${currentTask?.roomName ?? 'current step'} · ${batteryLabel}`
                    : `Cleaning ${currentTask?.roomName ?? 'current step'} · ${batteryLabel}`
                  : `${idleVacuumState} · ${batteryLabel} · ${dueRooms.length} rooms due`
              }
            />
            {errorNotice}
            <div className="ha-vacuum-scheduler-ux-plan-summary">
              <span>
                <ha-icon
                  icon={
                    runState === 'active'
                      ? 'mdi:robot-vacuum'
                      : errorVisible
                        ? 'mdi:alert-circle-outline'
                        : 'mdi:check-circle-outline'
                  }
                ></ha-icon>
                <strong>
                  {runState === 'active'
                    ? paused
                      ? 'Paused'
                      : 'Cleaning'
                    : errorVisible
                      ? 'Needs attention'
                      : 'Ready'}
                </strong>
              </span>
              <span>
                {runState === 'active'
                  ? `${pendingCount} queued`
                  : `${queueTasks.length} steps · ${dueRooms.length} rooms`}
              </span>
            </div>

            {runState === 'active' ? (
              <section data-layout-id="current-run">
                <div className="ha-vacuum-scheduler-section-head ha-vacuum-scheduler-ux-active-queue-head">
                  <div>
                    <h3>Queue</h3>
                    <p>
                      {completedCount}/{queueTasks.length} steps done
                    </p>
                  </div>
                  <div className="ha-vacuum-scheduler-section-head-actions">
                    <button
                      className="ha-vacuum-scheduler-action-button ha-vacuum-scheduler-ux-primary-action ha-vacuum-scheduler-ux-queue-add-action"
                      type="button"
                      onClick={() => {
                        setSelectedRoomIds([]);
                        setView({ intent: 'append', kind: 'room-picker' });
                      }}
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
                    if (!event.over || event.active.id === event.over.id) {
                      return;
                    }
                    setQueueTasks((current) => {
                      const pendingTasks = current.filter((task) => task.status === 'pending');
                      const oldIndex = pendingTasks.findIndex(
                        (task) => task.id === event.active.id,
                      );
                      const newIndex = pendingTasks.findIndex(
                        (task) => task.id === event.over?.id,
                      );
                      if (oldIndex === -1 || newIndex === -1) {
                        return current;
                      }
                      const reorderedPendingTasks = arrayMove(
                        pendingTasks,
                        oldIndex,
                        newIndex,
                      );
                      let pendingIndex = 0;
                      return current.map((task) =>
                        task.status === 'pending'
                          ? reorderedPendingTasks[pendingIndex++]
                          : task,
                      );
                    });
                  }}
                >
                  <SortableContext
                    items={queueTasks
                      .filter((task) => task.status === 'pending')
                      .map((task) => task.id)}
                    strategy={verticalListSortingStrategy}
                  >
                    <div className="ha-vacuum-scheduler-timeline-list" role="list">
                      {queueTasks.map((task, index) => {
                        const passNumber =
                          task.kind === 'mop'
                            ? mopPassNumber(queueTasks, index, task.roomId)
                            : 0;
                        return (
                          <SortableQueueTaskRow
                            key={task.id}
                            passNumber={passNumber}
                            task={task}
                            onRemove={() =>
                              setQueueTasks((current) =>
                                current.filter(
                                  (item) =>
                                    item.id !== task.id || item.status !== 'pending',
                                ),
                              )
                            }
                          />
                        );
                      })}
                    </div>
                  </SortableContext>
                </DndContext>
                <div className="ha-vacuum-scheduler-ux-footer-actions ha-vacuum-scheduler-ux-flow-actions ha-vacuum-scheduler-ux-run-actions">
                  <button
                    aria-haspopup="dialog"
                    className="ha-vacuum-scheduler-action-button ha-vacuum-scheduler-danger"
                    type="button"
                    onClick={() => setCancelConfirmationVisible(true)}
                  >
                    <ha-icon icon="mdi:stop-circle-outline"></ha-icon>
                    Cancel
                  </button>
                  <button
                    className="ha-vacuum-scheduler-action-button"
                    type="button"
                    onClick={() => void actions.sendVacuumHome()}
                  >
                    <ha-icon icon="mdi:home-map-marker"></ha-icon>
                    Home
                  </button>
                  <button
                    className="ha-vacuum-scheduler-action-button"
                    type="button"
                    onClick={() => {
                      void (paused ? actions.resumeActiveRun() : actions.pauseActiveRun());
                      setPaused((current) => !current);
                    }}
                  >
                    <ha-icon icon={paused ? 'mdi:play' : 'mdi:pause'}></ha-icon>
                    {paused ? 'Resume' : 'Pause'}
                  </button>
                </div>
              </section>
            ) : (
              <section data-layout-id="current-run">
                <div className="ha-vacuum-scheduler-section-head">
                  <h3>Queued</h3>
                </div>
                <div className="ha-vacuum-scheduler-timeline-list">
                  {dueRooms.map((room) => {
                    const roomTasks = queueTasks.filter((task) => task.roomId === room.id);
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
                              Due {formatDate(room.next_clean)} · {roomTasks.length} step
                              {roomTasks.length === 1 ? '' : 's'}
                            </span>
                          </div>
                        </div>
                        <span className="ha-vacuum-scheduler-timeline-badge">queued</span>
                      </div>
                    );
                  })}
                </div>
                <div className="ha-vacuum-scheduler-ux-footer-actions ha-vacuum-scheduler-ux-flow-actions">
                  <button
                    className="ha-vacuum-scheduler-action-button"
                    type="button"
                    onClick={() => {
                      setSelectedRoomIds(
                        rooms.filter((room) => room.enabled).map((room) => room.id),
                      );
                      setView({ intent: 'custom', kind: 'room-picker' });
                    }}
                  >
                    <ha-icon icon="mdi:plus"></ha-icon>
                    Custom clean
                  </button>
                  <button
                    className="ha-vacuum-scheduler-action-button ha-vacuum-scheduler-ux-primary-action"
                    disabled={dueRooms.length === 0}
                    type="button"
                    onClick={() => {
                      setSelectedRoomIds(dueRooms.map((room) => room.id));
                      setView({ intent: 'due', kind: 'room-picker' });
                    }}
                  >
                    <ha-icon icon="mdi:robot-vacuum"></ha-icon>
                    Clean due rooms
                  </button>
                </div>
              </section>
            )}
          </>
        )}
        {cancelConfirmationVisible ? (
          <div
            className="ha-vacuum-scheduler-ux-confirmation-overlay"
            onKeyDown={(event) => {
              if (event.key === 'Escape') {
                setCancelConfirmationVisible(false);
              }
            }}
          >
            <div
              aria-describedby="ha-vacuum-scheduler-cancel-description"
              aria-labelledby="ha-vacuum-scheduler-cancel-title"
              aria-modal="true"
              className="ha-vacuum-scheduler-ux-confirmation-dialog"
              role="alertdialog"
            >
              <ha-icon icon="mdi:alert-outline"></ha-icon>
              <div className="ha-vacuum-scheduler-ux-confirmation-copy">
                <h3 id="ha-vacuum-scheduler-cancel-title">Cancel cleaning?</h3>
                <p id="ha-vacuum-scheduler-cancel-description">
                  The current run will stop and pending queue steps will not be cleaned.
                </p>
              </div>
              <div className="ha-vacuum-scheduler-ux-confirmation-actions">
                <button
                  autoFocus
                  className="ha-vacuum-scheduler-action-button"
                  type="button"
                  onClick={() => setCancelConfirmationVisible(false)}
                >
                  Keep cleaning
                </button>
                <button
                  className="ha-vacuum-scheduler-action-button ha-vacuum-scheduler-danger ha-vacuum-scheduler-ux-confirm-action"
                  type="button"
                  onClick={() => {
                    void actions.cancelActiveRun();
                    setRunState('idle');
                    setPaused(false);
                    setErrorVisible(false);
                    setCancelConfirmationVisible(false);
                    setView({ kind: 'main' });
                    resetDuePlan();
                  }}
                >
                  Cancel cleaning
                </button>
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </PrototypeStage>
  );
};

export default CleaningPlanPrototype;
