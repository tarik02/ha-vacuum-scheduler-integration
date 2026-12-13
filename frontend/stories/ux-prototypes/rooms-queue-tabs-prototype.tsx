import { useMemo, useState } from 'preact/hooks';

import SegmentedControl from '../../src/components/SegmentedControl';
import { useVacuumSchedulerCardStore } from '../../src/state/vacuum-scheduler-store';
import { formatDate } from '../../src/vacuum-scheduler-card-view-helpers';
import {
  PrototypeCardHeader,
  PrototypeErrorOverlay,
  PrototypeManageView,
  PrototypeScheduleView,
  PrototypeStage,
  PrototypeStatusSummary,
  RunSettingsEditor,
  usePrototypeRooms,
} from './prototype-shared';
import type {
  PrototypeDemoState,
  PrototypeRunSettings,
  PrototypeTask,
} from './prototype-types';
import { runSettingsSummary, taskFromRoom } from './prototype-types';

type RoomsQueueTab = 'queue' | 'rooms';
type RoomsQueueRunState = Exclude<PrototypeDemoState, 'error'>;
type RoomsQueueView =
  | { kind: 'main' }
  | { kind: 'manage' }
  | { kind: 'schedule' }
  | { kind: 'settings'; settings: PrototypeRunSettings; taskId: string };

const RoomsQueueTabsPrototype = () => {
  const rooms = usePrototypeRooms();
  const { actions } = useVacuumSchedulerCardStore();
  const [runState, setRunState] = useState<RoomsQueueRunState>('idle');
  const [errorVisible, setErrorVisible] = useState(false);
  const [paused, setPaused] = useState(false);
  const [view, setView] = useState<RoomsQueueView>({ kind: 'main' });
  const [activeTab, setActiveTab] = useState<RoomsQueueTab>('queue');
  const [tasks, setTasks] = useState<PrototypeTask[]>(() =>
    rooms.filter((room) => room.due).slice(0, 3).map(taskFromRoom),
  );
  const [draftRoomIds, setDraftRoomIds] = useState<string[]>([]);

  const visibleTasks = useMemo(
    () =>
      tasks.map((task, index): PrototypeTask => ({
        ...task,
        status: runState === 'active' && index === 0 ? 'running' : 'pending',
      })),
    [runState, tasks],
  );
  const queuedRoomIds = tasks.map((task) => task.roomId);
  const dueRoomCount = rooms.filter((room) => room.due).length;
  const currentRoom = visibleTasks[0];
  const demoState: PrototypeDemoState = errorVisible ? 'error' : runState;

  return (
    <PrototypeStage
      demoState={demoState}
      onDemoStateChange={(state) => {
        if (state === 'error') {
          setErrorVisible(true);
          return;
        }
        setErrorVisible(false);
        setRunState(state);
        setPaused(false);
        setDraftRoomIds([]);
        setActiveTab('queue');
        setView({ kind: 'main' });
      }}
    >
      <div
        className="ha-vacuum-scheduler-card ha-vacuum-scheduler-card-ux"
        data-layout-id="card-root"
        data-ux-composition="rooms-queue-tabs"
      >
        {view.kind === 'schedule' ? (
          <PrototypeScheduleView onBack={() => setView({ kind: 'main' })} />
        ) : view.kind === 'manage' ? (
          <PrototypeManageView onBack={() => setView({ kind: 'main' })} />
        ) : view.kind === 'settings' ? (
          <RunSettingsEditor
            settings={view.settings}
            title={tasks.find((task) => task.id === view.taskId)?.roomName ?? 'Queue item'}
            onApply={() => {
              setTasks((current) =>
                current.map((task) =>
                  task.id === view.taskId ? { ...task, settings: view.settings } : task,
                ),
              );
              setView({ kind: 'main' });
            }}
            onBack={() => setView({ kind: 'main' })}
            onChange={(settings) => setView({ ...view, settings })}
          />
        ) : (
          <>
            <PrototypeCardHeader
              onOpenManage={() => setView({ kind: 'manage' })}
              onOpenSchedule={() => setView({ kind: 'schedule' })}
              subtitle={
                runState === 'active'
                  ? paused
                    ? `Paused in ${currentRoom?.roomName ?? 'current room'}`
                    : `Cleaning ${currentRoom?.roomName ?? 'selected rooms'} · 62% battery`
                  : `${dueRoomCount} due today · ${tasks.length} in draft`
              }
            />

            {runState === 'active' ? (
              <PrototypeStatusSummary
                stateLabel={paused ? 'Paused' : 'Cleaning'}
                onOpen={() => setView({ kind: 'manage' })}
              />
            ) : null}

            {runState === 'active' ? (
              <section data-layout-id="current-run">
                <div className="ha-vacuum-scheduler-section-head">
                  <div>
                    <h3>{paused ? 'Run paused' : 'Run in progress'}</h3>
                    <p>Room 1 of {visibleTasks.length} · 48% of current room</p>
                  </div>
                  <div className="ha-vacuum-scheduler-section-head-actions">
                    <button
                      className="ha-vacuum-scheduler-action-button"
                      type="button"
                      onClick={() => {
                        void (paused ? actions.resumeActiveRun() : actions.pauseActiveRun());
                        setPaused((current) => !current);
                      }}
                    >
                      {paused ? 'Resume' : 'Pause'}
                    </button>
                    <button
                      className="ha-vacuum-scheduler-action-button"
                      type="button"
                      onClick={() => {
                        void actions.sendVacuumHome();
                        setPaused(true);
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
                      }}
                    >
                      Cancel
                    </button>
                  </div>
                </div>
                <div className="ha-vacuum-scheduler-run-meta">
                  <span>{paused ? 'Ready to resume' : 'Started 10:42'}</span>
                  <span>0/{visibleTasks.length} rooms done</span>
                </div>
              </section>
            ) : null}

            <SegmentedControl<RoomsQueueTab>
              ariaLabel="Queue workspace"
              className="ha-vacuum-scheduler-ux-tabs"
              options={[
                { content: `Queue · ${visibleTasks.length}`, value: 'queue' },
                { content: 'Rooms', value: 'rooms' },
              ]}
              value={activeTab}
              onChange={(tab) => {
                if (!Array.isArray(tab)) setActiveTab(tab);
              }}
            />

            {activeTab === 'queue' ? (
              <section role="tabpanel">
                <div className="ha-vacuum-scheduler-section-head">
                  <div>
                    <h3>{runState === 'active' ? 'Active queue' : 'Due draft'}</h3>
                    <p>
                      {runState === 'active'
                        ? 'Change pending rooms while cleaning continues'
                        : 'Review order and settings before starting'}
                    </p>
                  </div>
                  {runState === 'idle' ? (
                    <button
                      className="ha-vacuum-scheduler-action-button"
                      disabled={dueRoomCount === 0}
                      type="button"
                      onClick={() => setTasks(rooms.filter((room) => room.due).map(taskFromRoom))}
                    >
                      Reset to due
                    </button>
                  ) : null}
                </div>

                {visibleTasks.length === 0 ? (
                  <div className="ha-vacuum-scheduler-empty ha-vacuum-scheduler-section-empty">
                    <ha-icon icon="mdi:playlist-plus"></ha-icon>
                    <strong>Queue is empty</strong>
                    <span>Open Rooms to add a room</span>
                  </div>
                ) : (
                  <div className="ha-vacuum-scheduler-timeline-list">
                    {visibleTasks.map((task, index) => (
                      <div
                        className={`ha-vacuum-scheduler-timeline-item${task.status === 'running' ? ' ha-vacuum-scheduler-running' : ''}`}
                        key={task.id}
                      >
                        <div className="ha-vacuum-scheduler-timeline-main">
                          <ha-icon
                            className="ha-vacuum-scheduler-timeline-icon"
                            icon={task.status === 'running' ? 'mdi:play-circle' : 'mdi:drag'}
                          ></ha-icon>
                          <div className="ha-vacuum-scheduler-timeline-copy">
                            <strong>{task.roomName}</strong>
                            <span>
                              {task.status === 'running'
                                ? `48% · ${runSettingsSummary(task.settings)}`
                                : runSettingsSummary(task.settings)}
                            </span>
                          </div>
                        </div>
                        <div className="ha-vacuum-scheduler-timeline-side">
                          {task.status === 'running' ? (
                            <span className="ha-vacuum-scheduler-timeline-badge">cleaning</span>
                          ) : (
                            <>
                              <button
                                aria-label={`Move ${task.roomName} up`}
                                className="ha-vacuum-scheduler-room-expand ha-vacuum-scheduler-ux-touch-icon"
                                disabled={index === 0 || (runState === 'active' && index === 1)}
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
                                disabled={index === visibleTasks.length - 1}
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
                                className="ha-vacuum-scheduler-room-mini-action ha-vacuum-scheduler-ux-mini-action"
                                type="button"
                                onClick={() =>
                                  setView({
                                    kind: 'settings',
                                    settings: task.settings,
                                    taskId: task.id,
                                  })
                                }
                              >
                                Edit
                              </button>
                              <button
                                aria-label={`Remove ${task.roomName}`}
                                className="ha-vacuum-scheduler-room-expand ha-vacuum-scheduler-ux-touch-icon"
                                type="button"
                                onClick={() =>
                                  setTasks((current) => current.filter((item) => item.id !== task.id))
                                }
                              >
                                <ha-icon icon="mdi:close"></ha-icon>
                              </button>
                            </>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            ) : (
              <section role="tabpanel">
                <div className="ha-vacuum-scheduler-section-head">
                  <div>
                    <h3>{runState === 'active' ? 'Append rooms' : 'Room browser'}</h3>
                    <p>Queued rooms stay visible and marked</p>
                  </div>
                </div>
                <div className="ha-vacuum-scheduler-timeline-list">
                  {rooms.map((room) => {
                    const alreadyQueued = queuedRoomIds.includes(room.id);
                    const selected = draftRoomIds.includes(room.id);
                    return (
                      <button
                        aria-pressed={alreadyQueued || selected}
                        className={`ha-vacuum-scheduler-timeline-item ha-vacuum-scheduler-ux-room-choice${alreadyQueued || selected ? ' ha-vacuum-scheduler-selected' : ''}`}
                        disabled={runState === 'active' && alreadyQueued}
                        key={room.id}
                        type="button"
                        onClick={() => {
                          if (runState === 'active') {
                            setDraftRoomIds((current) =>
                              current.includes(room.id)
                                ? current.filter((roomId) => roomId !== room.id)
                                : [...current, room.id],
                            );
                            return;
                          }
                          setTasks((current) =>
                            alreadyQueued
                              ? current.filter((task) => task.roomId !== room.id)
                              : [...current, taskFromRoom(room, current.length)],
                          );
                        }}
                      >
                        <span className="ha-vacuum-scheduler-timeline-main">
                          <ha-icon
                            className="ha-vacuum-scheduler-timeline-icon"
                            icon={room.due ? 'mdi:clock-alert-outline' : 'mdi:floor-plan'}
                          ></ha-icon>
                          <span className="ha-vacuum-scheduler-timeline-copy">
                            <strong>{room.name}</strong>
                            <span>
                              {room.due
                                ? `Due today · last ${formatDate(room.last_cleaned)}`
                                : `Next ${formatDate(room.next_clean)} · every ${room.frequency_days}d`}
                            </span>
                          </span>
                        </span>
                        <span className="ha-vacuum-scheduler-timeline-side">
                          {alreadyQueued ? (
                            <span className="ha-vacuum-scheduler-timeline-badge">
                              {runState === 'active' ? 'already queued' : 'in draft'}
                            </span>
                          ) : selected ? (
                            <span className="ha-vacuum-scheduler-timeline-badge">selected</span>
                          ) : null}
                          <ha-icon
                            icon={alreadyQueued || selected ? 'mdi:check-circle' : 'mdi:circle-outline'}
                          ></ha-icon>
                        </span>
                      </button>
                    );
                  })}
                </div>
                {runState === 'active' ? (
                  <div className="ha-vacuum-scheduler-ux-footer-actions">
                    <span>{draftRoomIds.length} selected to append</span>
                    <button
                      className="ha-vacuum-scheduler-action-button ha-vacuum-scheduler-ux-primary-action"
                      disabled={draftRoomIds.length === 0}
                      type="button"
                      onClick={() => {
                        setTasks((current) => [
                          ...current,
                          ...rooms
                            .filter((room) => draftRoomIds.includes(room.id))
                            .map((room, index) => taskFromRoom(room, current.length + index)),
                        ]);
                        setDraftRoomIds([]);
                        setActiveTab('queue');
                      }}
                    >
                      Append to active queue
                    </button>
                  </div>
                ) : null}
              </section>
            )}

            <div className="ha-vacuum-scheduler-ux-footer-actions">
              <span>
                {runState === 'active'
                  ? `${Math.max(visibleTasks.length - 1, 0)} rooms remaining`
                  : `${visibleTasks.length} rooms ready`}
              </span>
              {runState === 'idle' ? (
                <button
                  className="ha-vacuum-scheduler-action-button ha-vacuum-scheduler-ux-primary-action"
                  disabled={tasks.length === 0}
                  type="button"
                  onClick={() => {
                    void actions.cleanSelectedRooms(tasks.map((task) => task.roomId));
                    setRunState('active');
                    setPaused(false);
                    setActiveTab('queue');
                  }}
                >
                  Start queue
                </button>
              ) : activeTab === 'queue' ? (
                <button
                  className="ha-vacuum-scheduler-action-button"
                  disabled={queuedRoomIds.length === rooms.length}
                  type="button"
                  onClick={() => {
                    setDraftRoomIds([]);
                    setActiveTab('rooms');
                  }}
                >
                  Add rooms
                </button>
              ) : null}
            </div>
          </>
        )}

        <PrototypeErrorOverlay
          active={runState === 'active'}
          visible={errorVisible}
          onDismiss={() => setErrorVisible(false)}
          onRetry={() => {
            void actions.resumeActiveRun();
            setErrorVisible(false);
            setRunState('active');
            setPaused(false);
            setActiveTab('queue');
            setView({ kind: 'main' });
          }}
          onSendHome={() => {
            void actions.sendVacuumHome();
            setErrorVisible(false);
            setRunState('idle');
            setPaused(false);
            setActiveTab('queue');
            setView({ kind: 'main' });
          }}
        />
      </div>
    </PrototypeStage>
  );
};

export default RoomsQueueTabsPrototype;
