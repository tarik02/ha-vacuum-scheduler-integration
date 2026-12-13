import { useRef, useState } from 'preact/hooks';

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
import { taskFromRoom } from './prototype-types';

type QueueComposerView =
  | { kind: 'queue' }
  | { destination: 'active' | 'draft'; kind: 'rooms' }
  | { kind: 'settings'; settings: PrototypeRunSettings; taskId: string }
  | { kind: 'schedule' }
  | { kind: 'manage' };

type QueueComposerRunState = Exclude<PrototypeDemoState, 'error'>;

const QueueComposerPrototype = () => {
  const rooms = usePrototypeRooms();
  const { actions } = useVacuumSchedulerCardStore();
  const [runState, setRunState] = useState<QueueComposerRunState>('idle');
  const [errorVisible, setErrorVisible] = useState(false);
  const [paused, setPaused] = useState(false);
  const [view, setView] = useState<QueueComposerView>({ kind: 'queue' });
  const [selectedRoomIds, setSelectedRoomIds] = useState<string[]>([]);
  const [tasks, setTasks] = useState<PrototypeTask[]>(() =>
    rooms.filter((room) => room.due).map(taskFromRoom),
  );
  const nextTaskIndex = useRef(rooms.length);

  const completedCount = tasks.filter((task) => task.status === 'done').length;
  const currentTask = tasks.find((task) => task.status === 'running');
  const pendingCount = tasks.filter((task) => task.status === 'pending').length;

  return (
    <PrototypeStage
      demoState={errorVisible ? 'error' : runState}
      onDemoStateChange={(state) => {
        if (state === 'error') {
          setErrorVisible(true);
          return;
        }

        setErrorVisible(false);
        setPaused(false);
        setRunState(state);
        setView({ kind: 'queue' });
        setTasks((current) => {
          if (state === 'idle') {
            return current.map((task) => ({ ...task, status: 'pending' }));
          }

          const representativeQueue = [...current];
          const additionalRooms = rooms
            .filter(
              (room) => !representativeQueue.some((task) => task.roomId === room.id),
            )
            .slice(0, 3 - representativeQueue.length);
          representativeQueue.push(
            ...additionalRooms.map((room, index) =>
              taskFromRoom(room, nextTaskIndex.current + index),
            ),
          );
          nextTaskIndex.current += additionalRooms.length;

          return representativeQueue.map((task, index) => ({
            ...task,
            status: index === 0 ? 'done' : index === 1 ? 'running' : 'pending',
          }));
        });
      }}
    >
      <div
        className="ha-vacuum-scheduler-card ha-vacuum-scheduler-card-ux"
        data-layout-id="card-root"
        data-ux-composition="queue-composer"
      >
        {view.kind === 'schedule' ? (
          <PrototypeScheduleView onBack={() => setView({ kind: 'queue' })} />
        ) : view.kind === 'manage' ? (
          <PrototypeManageView onBack={() => setView({ kind: 'queue' })} />
        ) : view.kind === 'rooms' ? (
          <>
            <PrototypeViewHeader
              onBack={() => {
                setSelectedRoomIds([]);
                setView({ kind: 'queue' });
              }}
              subtitle={
                view.destination === 'active'
                  ? 'New rooms join after the pending queue'
                  : 'Choose any enabled room for this clean'
              }
              title={view.destination === 'active' ? 'Append rooms' : 'Add rooms'}
            />
            <RoomChoiceList
              rooms={rooms.filter(
                (room) => !tasks.some((task) => task.roomId === room.id),
              )}
              selectedRoomIds={selectedRoomIds}
              onToggleRoom={(roomId) =>
                setSelectedRoomIds((current) =>
                  current.includes(roomId)
                    ? current.filter((id) => id !== roomId)
                    : [...current, roomId],
                )
              }
            />
            <div className="ha-vacuum-scheduler-ux-footer-actions">
              <span>{selectedRoomIds.length} selected</span>
              <button
                className="ha-vacuum-scheduler-action-button ha-vacuum-scheduler-ux-primary-action"
                disabled={selectedRoomIds.length === 0}
                type="button"
                onClick={() => {
                  const selectedRooms = rooms.filter((room) =>
                    selectedRoomIds.includes(room.id),
                  );
                  const firstTaskIndex = nextTaskIndex.current;
                  nextTaskIndex.current += selectedRooms.length;
                  setTasks((current) => [
                    ...current,
                    ...selectedRooms.map((room, index) =>
                      taskFromRoom(room, firstTaskIndex + index),
                    ),
                  ]);
                  setSelectedRoomIds([]);
                  setView({ kind: 'queue' });
                }}
              >
                {view.destination === 'active' ? 'Append to queue' : 'Add to queue'}
              </button>
            </div>
          </>
        ) : view.kind === 'settings' ? (
          <RunSettingsEditor
            settings={view.settings}
            title={
              tasks.find((task) => task.id === view.taskId)?.roomName ?? 'One-time settings'
            }
            onApply={() => {
              setTasks((current) =>
                current.map((task) =>
                  task.id === view.taskId ? { ...task, settings: view.settings } : task,
                ),
              );
              setView({ kind: 'queue' });
            }}
            onBack={() => setView({ kind: 'queue' })}
            onChange={(settings) => setView({ ...view, settings })}
          />
        ) : (
          <>
            <PrototypeCardHeader
              onOpenManage={() => setView({ kind: 'manage' })}
              onOpenSchedule={() => setView({ kind: 'schedule' })}
              subtitle={
                runState === 'idle'
                  ? `${tasks.length} rooms in one-time queue`
                  : paused
                    ? `Paused in ${currentTask?.roomName ?? 'active queue'}`
                    : `Cleaning ${currentTask?.roomName ?? 'active queue'} · 78% battery`
              }
            />

            {runState === 'active' ? (
              <PrototypeStatusSummary
                stateLabel={paused ? 'Paused' : 'Cleaning'}
                onOpen={() => setView({ kind: 'manage' })}
              />
            ) : null}

            <section data-layout-id="current-run">
              <div className="ha-vacuum-scheduler-section-head">
                <div>
                  <h3>{runState === 'idle' ? 'Queue workbench' : 'Active queue'}</h3>
                  <p>
                    {runState === 'idle'
                      ? 'Review today\'s rooms, order, and one-time settings'
                      : paused
                        ? 'The queue and current room are paused'
                        : 'Completed, current, and pending rooms stay visible'}
                  </p>
                </div>
                {runState === 'active' ? (
                  <div className="ha-vacuum-scheduler-section-head-actions ha-vacuum-scheduler-timeline-actions">
                    <button
                      className="ha-vacuum-scheduler-action-button"
                      type="button"
                      onClick={() => {
                        setPaused((current) => !current);
                        void (paused ? actions.resumeActiveRun() : actions.pauseActiveRun());
                      }}
                    >
                      {paused ? 'Resume' : 'Pause'}
                    </button>
                    <button
                      className="ha-vacuum-scheduler-action-button"
                      type="button"
                      onClick={() => {
                        setPaused(true);
                        void actions.sendVacuumHome();
                      }}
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
                        setTasks((current) =>
                          current.map((task) => ({ ...task, status: 'pending' })),
                        );
                      }}
                    >
                      Cancel
                    </button>
                  </div>
                ) : null}
              </div>

              {runState === 'active' ? (
                <div className="ha-vacuum-scheduler-run-meta">
                  <span>Started today at 08:14</span>
                  <span>
                    {completedCount}/{tasks.length} complete · {pendingCount} pending
                  </span>
                </div>
              ) : null}

              {tasks.length === 0 ? (
                <div className="ha-vacuum-scheduler-empty ha-vacuum-scheduler-section-empty">
                  <ha-icon icon="mdi:playlist-plus"></ha-icon>
                  <strong>Queue is empty</strong>
                  <span>Add one room or several</span>
                </div>
              ) : runState === 'active' ? (
                <PrototypeQueueList
                  tasks={tasks}
                  onDeferTask={(taskId) =>
                    setTasks((current) => {
                      const deferredTask = current.find((task) => task.id === taskId);
                      return deferredTask
                        ? [...current.filter((task) => task.id !== taskId), deferredTask]
                        : current;
                    })
                  }
                  onSkipTask={(taskId) =>
                    setTasks((current) => current.filter((task) => task.id !== taskId))
                  }
                />
              ) : (
                <div className="ha-vacuum-scheduler-timeline-list">
                  {tasks.map((task, index) => {
                    const room = rooms.find((candidate) => candidate.id === task.roomId);
                    return (
                      <div
                        className="ha-vacuum-scheduler-timeline-item ha-vacuum-scheduler-queued"
                        key={task.id}
                      >
                        <div className="ha-vacuum-scheduler-timeline-main">
                          <ha-icon
                            className="ha-vacuum-scheduler-timeline-icon"
                            icon="mdi:drag"
                          ></ha-icon>
                          <div className="ha-vacuum-scheduler-timeline-copy">
                            <strong>{task.roomName}</strong>
                            <span>
                              {room?.due ? 'Due today' : `Next ${formatDate(room?.next_clean)}`}
                              {' · '}
                              {room?.last_cleaned
                                ? `last cleaned ${formatDate(room.last_cleaned)}`
                                : 'never cleaned'}
                              {room ? ` · every ${room.frequency_days} days` : ''}
                            </span>
                            <span>
                              {task.settings.mode === 'vacuum'
                                ? 'Vacuum'
                                : task.settings.mode === 'mop'
                                  ? 'Mop'
                                  : task.settings.mode === 'mop_after_vacuum'
                                    ? 'Vacuum, then mop'
                                    : 'Vacuum + mop'}
                              {' · mop '}
                              {task.settings.mode === 'vacuum'
                                ? 'off'
                                : `×${task.settings.mopPasses}`}
                              {' · suction '}
                              {task.settings.suctionLevel}
                              {' · '}
                              {task.settings.mode === 'vacuum'
                                ? 'water off'
                                : `water ${task.settings.waterLevel}`}
                            </span>
                          </div>
                        </div>
                        <div className="ha-vacuum-scheduler-timeline-side">
                          {room?.due ? (
                            <span className="ha-vacuum-scheduler-timeline-badge">due</span>
                          ) : null}
                          <button
                            aria-label={`Move ${task.roomName} up`}
                            className="ha-vacuum-scheduler-room-expand ha-vacuum-scheduler-ux-touch-icon"
                            disabled={index === 0}
                            type="button"
                            onClick={() =>
                              setTasks((current) => {
                                const next = [...current];
                                [next[index - 1], next[index]] = [next[index], next[index - 1]];
                                return next;
                              })
                            }
                          >
                            <ha-icon icon="mdi:arrow-up"></ha-icon>
                          </button>
                          <button
                            aria-label={`Move ${task.roomName} down`}
                            className="ha-vacuum-scheduler-room-expand ha-vacuum-scheduler-ux-touch-icon"
                            disabled={index === tasks.length - 1}
                            type="button"
                            onClick={() =>
                              setTasks((current) => {
                                const next = [...current];
                                [next[index], next[index + 1]] = [next[index + 1], next[index]];
                                return next;
                              })
                            }
                          >
                            <ha-icon icon="mdi:arrow-down"></ha-icon>
                          </button>
                          <button
                            aria-label={`Edit one-time settings for ${task.roomName}`}
                            className="ha-vacuum-scheduler-room-expand ha-vacuum-scheduler-ux-touch-icon"
                            type="button"
                            onClick={() =>
                              setView({
                                kind: 'settings',
                                settings: task.settings,
                                taskId: task.id,
                              })
                            }
                          >
                            <ha-icon icon="mdi:tune"></ha-icon>
                          </button>
                          <button
                            aria-label={`Remove ${task.roomName}`}
                            className="ha-vacuum-scheduler-room-expand ha-vacuum-scheduler-ux-touch-icon"
                            type="button"
                            onClick={() =>
                              setTasks((current) =>
                                current.filter((item) => item.id !== task.id),
                              )
                            }
                          >
                            <ha-icon icon="mdi:close"></ha-icon>
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </section>

            <div className="ha-vacuum-scheduler-ux-footer-actions">
              <span>
                {runState === 'idle'
                  ? `${tasks.filter((task) => rooms.find((room) => room.id === task.roomId)?.due).length} due today`
                  : `${tasks.length} rooms · ${completedCount} complete`}
              </span>
              <button
                className="ha-vacuum-scheduler-action-button"
                disabled={tasks.length === rooms.length}
                type="button"
                onClick={() => {
                  setSelectedRoomIds([]);
                  setView({
                    destination: runState === 'idle' ? 'draft' : 'active',
                    kind: 'rooms',
                  });
                }}
              >
                {runState === 'idle' ? 'Add rooms' : 'Append rooms'}
              </button>
              {runState === 'idle' ? (
                <>
                  <button
                    className="ha-vacuum-scheduler-action-button"
                    disabled={!tasks.some((task) =>
                      rooms.find((room) => room.id === task.roomId)?.due,
                    )}
                    type="button"
                    onClick={() => {
                      void actions.dismissToday();
                      setTasks((current) =>
                        current.filter(
                          (task) => !rooms.find((room) => room.id === task.roomId)?.due,
                        ),
                      );
                    }}
                  >
                    Skip due today
                  </button>
                  <button
                    className="ha-vacuum-scheduler-action-button ha-vacuum-scheduler-ux-primary-action"
                    disabled={tasks.length === 0}
                    type="button"
                    onClick={() => {
                      void actions.cleanSelectedRooms(tasks.map((task) => task.roomId));
                      setRunState('active');
                      setPaused(false);
                      setTasks((current) =>
                        current.map((task, index) => ({
                          ...task,
                          status: index === 0 ? 'running' : 'pending',
                        })),
                      );
                    }}
                  >
                    Start queue
                  </button>
                </>
              ) : null}
            </div>
          </>
        )}

        <PrototypeErrorOverlay
          active={runState === 'active'}
          visible={errorVisible}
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
            setErrorVisible(false);
            setPaused(false);
            setView({ kind: 'queue' });
            setTasks((current) =>
              current.map((task) => ({ ...task, status: 'pending' })),
            );
          }}
        />
      </div>
    </PrototypeStage>
  );
};

export default QueueComposerPrototype;
