import { useMemo, useState } from 'preact/hooks';

import { useVacuumSchedulerCardStore } from '../../src/state/vacuum-scheduler-store';
import { formatDate } from '../../src/vacuum-scheduler-card-view-helpers';
import {
  PrototypeCardHeader,
  PrototypeErrorOverlay,
  PrototypeManageView,
  PrototypeQueueList,
  PrototypeScheduleView,
  PrototypeStage,
  PrototypeStatusSummary,
  PrototypeViewHeader,
  RoomChoiceList,
  RunSettingsEditor,
  usePrototypeRooms,
} from './prototype-shared';
import type {
  PrototypeDemoState,
  PrototypeRunSettings,
  PrototypeTask,
} from './prototype-types';
import { runSettingsSummary, taskFromRoom } from './prototype-types';

type GuidedView =
  | { kind: 'main' }
  | { destination: 'append' | 'launch'; kind: 'rooms' }
  | { kind: 'review' }
  | { kind: 'settings'; taskId: string }
  | { kind: 'schedule' }
  | { kind: 'manage' };

type GuidedRunState = Exclude<PrototypeDemoState, 'error'>;

const GuidedQueuePrototype = () => {
  const rooms = usePrototypeRooms();
  const { actions } = useVacuumSchedulerCardStore();
  const [runState, setRunState] = useState<GuidedRunState>('idle');
  const [errorVisible, setErrorVisible] = useState(false);
  const [view, setView] = useState<GuidedView>({ kind: 'main' });
  const [selectedRoomIds, setSelectedRoomIds] = useState<string[]>([]);
  const [tasks, setTasks] = useState<PrototypeTask[]>(() =>
    rooms.filter((room) => room.due).map(taskFromRoom),
  );
  const [paused, setPaused] = useState(false);
  const dueRooms = rooms.filter((room) => room.due);
  const editingTask =
    view.kind === 'settings' ? tasks.find((task) => task.id === view.taskId) : undefined;
  const visibleTasks = useMemo(
    () =>
      tasks.map((task, index): PrototypeTask => ({
        ...task,
        status: runState === 'active' && index === 0 ? 'running' : 'pending',
      })),
    [runState, tasks],
  );

  const startTasks = (nextTasks: PrototypeTask[]): void => {
    if (nextTasks.length === 0) return;
    setTasks(nextTasks);
    void actions.cleanSelectedRooms(nextTasks.map((task) => task.roomId));
    setRunState('active');
    setPaused(false);
    setView({ kind: 'main' });
  };

  return (
    <PrototypeStage
      demoState={errorVisible ? 'error' : runState}
      onDemoStateChange={(state) => {
        if (state === 'error') {
          setErrorVisible(true);
          return;
        }
        setErrorVisible(false);
        setRunState(state);
        setPaused(false);
        setView({ kind: 'main' });
      }}
    >
      <div
        className="ha-vacuum-scheduler-card ha-vacuum-scheduler-card-ux"
        data-layout-id="card-root"
        data-ux-composition="guided-queue"
      >
        {view.kind === 'schedule' ? (
          <PrototypeScheduleView onBack={() => setView({ kind: 'main' })} />
        ) : view.kind === 'manage' ? (
          <PrototypeManageView onBack={() => setView({ kind: 'main' })} />
        ) : view.kind === 'rooms' ? (
          <>
            <PrototypeViewHeader
              onBack={() => setView({ kind: 'main' })}
              subtitle={
                view.destination === 'append'
                  ? 'Selected rooms join the end of this run'
                  : 'Start now, or review one-time settings first'
              }
              title={view.destination === 'append' ? 'Add rooms' : 'Choose rooms'}
            />
            <RoomChoiceList
              rooms={
                view.destination === 'append'
                  ? rooms.filter((room) => !tasks.some((task) => task.roomId === room.id))
                  : rooms
              }
              selectedRoomIds={selectedRoomIds}
              onToggleRoom={(roomId) =>
                setSelectedRoomIds((current) =>
                  current.includes(roomId)
                    ? current.filter((selectedId) => selectedId !== roomId)
                    : [...current, roomId],
                )
              }
            />
            <div className="ha-vacuum-scheduler-ux-footer-actions">
              <span>{selectedRoomIds.length} selected</span>
              {view.destination === 'launch' ? (
                <button
                  className="ha-vacuum-scheduler-action-button"
                  disabled={selectedRoomIds.length === 0}
                  type="button"
                  onClick={() => {
                    setTasks((current) =>
                      rooms
                        .filter((room) => selectedRoomIds.includes(room.id))
                        .map((room, index) =>
                          current.find((task) => task.roomId === room.id) ??
                          taskFromRoom(room, index),
                        ),
                    );
                    setView({ kind: 'review' });
                  }}
                >
                  Review and edit
                </button>
              ) : null}
              <button
                className="ha-vacuum-scheduler-action-button ha-vacuum-scheduler-ux-primary-action"
                disabled={selectedRoomIds.length === 0}
                type="button"
                onClick={() => {
                  const selectedRooms = rooms.filter((room) =>
                    selectedRoomIds.includes(room.id),
                  );
                  if (view.destination === 'append') {
                    setTasks((current) => [
                      ...current,
                      ...selectedRooms
                        .filter(
                          (room) => !current.some((task) => task.roomId === room.id),
                        )
                        .map((room, index) => taskFromRoom(room, current.length + index)),
                    ]);
                    setSelectedRoomIds([]);
                    setView({ kind: 'main' });
                    return;
                  }
                  startTasks(
                    selectedRooms.map((room, index) => taskFromRoom(room, index)),
                  );
                }}
              >
                {view.destination === 'append' ? 'Add to run' : 'Start now'}
              </button>
            </div>
          </>
        ) : view.kind === 'review' ? (
          <>
            <PrototypeViewHeader
              onBack={() => {
                setSelectedRoomIds(tasks.map((task) => task.roomId));
                setView({ destination: 'launch', kind: 'rooms' });
              }}
              subtitle="These changes apply once and do not alter room schedules"
              title="Review this clean"
            />
            <PrototypeQueueList
              editable
              tasks={tasks}
              onEditTask={(taskId) => setView({ kind: 'settings', taskId })}
              onRemoveTask={(taskId) =>
                setTasks((current) => current.filter((task) => task.id !== taskId))
              }
            />
            <div className="ha-vacuum-scheduler-ux-footer-actions">
              <span>{tasks.length} rooms</span>
              <button
                className="ha-vacuum-scheduler-action-button"
                type="button"
                onClick={() => {
                  setSelectedRoomIds(tasks.map((task) => task.roomId));
                  setView({ destination: 'launch', kind: 'rooms' });
                }}
              >
                Change rooms
              </button>
              <button
                className="ha-vacuum-scheduler-action-button ha-vacuum-scheduler-ux-primary-action"
                disabled={tasks.length === 0}
                type="button"
                onClick={() => startTasks(tasks)}
              >
                Start cleaning
              </button>
            </div>
          </>
        ) : view.kind === 'settings' && editingTask ? (
          <RunSettingsEditor
            settings={editingTask.settings}
            title={editingTask.roomName}
            onApply={() => setView({ kind: 'review' })}
            onBack={() => setView({ kind: 'review' })}
            onChange={(settings: PrototypeRunSettings) =>
              setTasks((current) =>
                current.map((task) =>
                  task.id === editingTask.id ? { ...task, settings } : task,
                ),
              )
            }
          />
        ) : (
          <>
            <PrototypeCardHeader
              onOpenManage={() => setView({ kind: 'manage' })}
              onOpenSchedule={() => setView({ kind: 'schedule' })}
              subtitle={
                runState === 'active'
                  ? paused
                    ? `Paused in ${visibleTasks[0]?.roomName ?? 'current room'}`
                    : `Cleaning ${visibleTasks[0]?.roomName ?? 'selected rooms'}`
                  : dueRooms.length === 0
                    ? 'Everything is clean'
                    : `${dueRooms.length} rooms due today`
              }
            />

            {runState === 'active' ? (
              <>
                <PrototypeStatusSummary
                  stateLabel={paused ? 'Paused' : 'Cleaning'}
                  onOpen={() => setView({ kind: 'manage' })}
                />
                <section data-layout-id="current-run">
                  <div className="ha-vacuum-scheduler-section-head">
                    <div>
                      <h3>Current plan</h3>
                      <p>
                        {paused ? 'Run paused' : 'In progress'} · room 1 of {visibleTasks.length}
                      </p>
                    </div>
                    <div className="ha-vacuum-scheduler-section-head-actions ha-vacuum-scheduler-timeline-actions">
                      <button
                        className="ha-vacuum-scheduler-action-button"
                        type="button"
                        onClick={() => {
                          void (paused
                            ? actions.resumeActiveRun()
                            : actions.pauseActiveRun());
                          setPaused((current) => !current);
                        }}
                      >
                        {paused ? 'Resume' : 'Pause'}
                      </button>
                      <button
                        className="ha-vacuum-scheduler-action-button"
                        type="button"
                        onClick={() => void actions.sendVacuumHome()}
                      >
                        Home
                      </button>
                      <button
                        className="ha-vacuum-scheduler-action-button ha-vacuum-scheduler-danger"
                        type="button"
                        onClick={() => {
                          void actions.cancelActiveRun();
                          setRunState('idle');
                          setPaused(false);
                        }}
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                  <div className="ha-vacuum-scheduler-run-meta">
                    <span>{paused ? 'Waiting to resume' : 'Cleaning now'}</span>
                    <span>0/{visibleTasks.length} rooms done</span>
                  </div>
                  <div className="ha-vacuum-scheduler-timeline-list">
                    {visibleTasks.map((task, index) => (
                      <div
                        className={`ha-vacuum-scheduler-timeline-item${task.status === 'running' ? ' ha-vacuum-scheduler-running' : ''}`}
                        key={task.id}
                      >
                        <div className="ha-vacuum-scheduler-timeline-main">
                          <ha-icon
                            className="ha-vacuum-scheduler-timeline-icon"
                            icon={task.status === 'running' ? 'mdi:play-circle' : 'mdi:circle-outline'}
                          ></ha-icon>
                          <div className="ha-vacuum-scheduler-timeline-copy">
                            <strong>{task.roomName}</strong>
                            <span>{runSettingsSummary(task.settings)}</span>
                            <span>
                              Suction {task.settings.suctionLevel}
                              {task.settings.mode === 'vacuum'
                                ? ''
                                : ` · Water ${task.settings.waterLevel}`}
                            </span>
                          </div>
                        </div>
                        <div className="ha-vacuum-scheduler-timeline-side">
                          {task.status === 'running' ? (
                            <span className="ha-vacuum-scheduler-timeline-badge">
                              {paused ? 'paused' : 'cleaning'}
                            </span>
                          ) : (
                            <>
                              <button
                                className="ha-vacuum-scheduler-room-mini-action ha-vacuum-scheduler-ux-mini-action"
                                type="button"
                                onClick={() =>
                                  setTasks((current) =>
                                    current.filter((item) => item.id !== task.id),
                                  )
                                }
                              >
                                Skip
                              </button>
                              <button
                                className="ha-vacuum-scheduler-room-mini-action ha-vacuum-scheduler-ux-mini-action"
                                disabled={index === visibleTasks.length - 1}
                                type="button"
                                onClick={() =>
                                  setTasks((current) => [
                                    ...current.filter((item) => item.id !== task.id),
                                    task,
                                  ])
                                }
                              >
                                Later
                              </button>
                            </>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="ha-vacuum-scheduler-ux-footer-actions">
                    <span>{Math.max(visibleTasks.length - 1, 0)} waiting</span>
                    <button
                      className="ha-vacuum-scheduler-action-button ha-vacuum-scheduler-ux-primary-action"
                      disabled={rooms.every((room) =>
                        tasks.some((task) => task.roomId === room.id),
                      )}
                      type="button"
                      onClick={() => {
                        setSelectedRoomIds([]);
                        setView({ destination: 'append', kind: 'rooms' });
                      }}
                    >
                      Add rooms
                    </button>
                  </div>
                </section>
              </>
            ) : (
              <section data-layout-id="current-run">
                <div className="ha-vacuum-scheduler-section-head">
                  <div>
                    <h3>Due plan</h3>
                    <p>Scheduled rooms keep their saved settings</p>
                  </div>
                  <div className="ha-vacuum-scheduler-section-head-actions ha-vacuum-scheduler-timeline-actions">
                    <button
                      className="ha-vacuum-scheduler-action-button"
                      type="button"
                      onClick={() => void actions.sendVacuumHome()}
                    >
                      Home
                    </button>
                    <button
                      className="ha-vacuum-scheduler-action-button"
                      disabled={dueRooms.length === 0}
                      type="button"
                      onClick={() => {
                        const dueTasks = dueRooms.map(taskFromRoom);
                        void actions.cleanDue();
                        setTasks(dueTasks);
                        setRunState('active');
                        setPaused(false);
                      }}
                    >
                      Clean due now
                    </button>
                    <button
                      className="ha-vacuum-scheduler-action-button"
                      disabled={dueRooms.length === 0}
                      type="button"
                      onClick={() => void actions.dismissToday()}
                    >
                      Skip today
                    </button>
                  </div>
                </div>
                {dueRooms.length > 0 ? (
                  <div className="ha-vacuum-scheduler-timeline-list">
                    {dueRooms.map((room) => (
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
                              {room.last_cleaned
                                ? `Last ${formatDate(room.last_cleaned)}`
                                : 'Never cleaned'}{' '}
                              · every {room.frequency_days} days
                            </span>
                          </div>
                        </div>
                        <div className="ha-vacuum-scheduler-timeline-side">
                          <span className="ha-vacuum-scheduler-timeline-badge">queued</span>
                          <span className="ha-vacuum-scheduler-timeline-detail">
                            due {formatDate(room.next_clean)}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="ha-vacuum-scheduler-empty ha-vacuum-scheduler-clean-state">
                    <ha-icon icon="mdi:check-decagram"></ha-icon>
                    <strong>Everything is clean</strong>
                  </div>
                )}
                <div className="ha-vacuum-scheduler-ux-footer-actions">
                  <span>Choose one room or build a one-time queue</span>
                  <button
                    className="ha-vacuum-scheduler-action-button ha-vacuum-scheduler-ux-primary-action"
                    type="button"
                    onClick={() => {
                      setSelectedRoomIds([]);
                      setView({ destination: 'launch', kind: 'rooms' });
                    }}
                  >
                    Choose rooms
                  </button>
                </div>
              </section>
            )}
          </>
        )}

        <PrototypeErrorOverlay
          active={runState === 'active'}
          visible={errorVisible}
          onDismiss={() => setErrorVisible(false)}
          onRetry={() => {
            if (runState === 'active') void actions.resumeActiveRun();
            setPaused(false);
            setErrorVisible(false);
          }}
          onSendHome={() => {
            void actions.sendVacuumHome();
            setRunState('idle');
            setPaused(false);
            setErrorVisible(false);
            setView({ kind: 'main' });
          }}
        />
      </div>
    </PrototypeStage>
  );
};

export default GuidedQueuePrototype;
