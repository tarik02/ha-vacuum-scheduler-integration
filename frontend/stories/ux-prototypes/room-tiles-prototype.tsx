import { useMemo, useState } from 'preact/hooks';

import SegmentedControl from '../../src/components/SegmentedControl';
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
  RunSettingsEditor,
  usePrototypeRooms,
} from './prototype-shared';
import type {
  PrototypeDemoState,
  PrototypeRunSettings,
  PrototypeTask,
} from './prototype-types';
import { runSettingsSummary, settingsFromRoom, taskFromRoom } from './prototype-types';

type RoomTilesRunState = Exclude<PrototypeDemoState, 'error'>;
type RoomTilesSelectionMode = 'single' | 'multiple';
type RoomTilesView =
  | { destination: 'active' | 'draft'; kind: 'rooms' }
  | { kind: 'manage' }
  | { kind: 'queue' }
  | { kind: 'review' }
  | {
      kind: 'settings';
      returnTo: 'review' | 'rooms';
      settings: PrototypeRunSettings;
      taskId?: string;
    }
  | { kind: 'schedule' };

const RoomTilesPrototype = () => {
  const rooms = usePrototypeRooms();
  const { actions } = useVacuumSchedulerCardStore();
  const [runState, setRunState] = useState<RoomTilesRunState>('idle');
  const [errorVisible, setErrorVisible] = useState(false);
  const [paused, setPaused] = useState(false);
  const [view, setView] = useState<RoomTilesView>({ destination: 'draft', kind: 'rooms' });
  const [selectionMode, setSelectionMode] = useState<RoomTilesSelectionMode>('multiple');
  const [selectedRoomIds, setSelectedRoomIds] = useState<string[]>(() =>
    rooms.filter((room) => room.due).slice(0, 2).map((room) => room.id),
  );
  const [oneTimeSettings, setOneTimeSettings] = useState<PrototypeRunSettings>();
  const [tasks, setTasks] = useState<PrototypeTask[]>(() =>
    rooms.filter((room) => room.due).slice(0, 2).map(taskFromRoom),
  );

  const visibleTasks = useMemo(
    () =>
      tasks.map((task, index): PrototypeTask => ({
        ...task,
        status: runState === 'active' && index === 0 ? 'running' : 'pending',
      })),
    [runState, tasks],
  );
  const queuedRoomIds = tasks.map((task) => task.roomId);
  const dueRooms = rooms.filter((room) => room.due);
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
        setSelectedRoomIds([]);
        setView(state === 'active' ? { kind: 'queue' } : { destination: 'draft', kind: 'rooms' });
      }}
    >
      <div
        className="ha-vacuum-scheduler-card ha-vacuum-scheduler-card-ux"
        data-layout-id="card-root"
        data-ux-composition="room-tiles"
      >
        {view.kind === 'schedule' ? (
          <PrototypeScheduleView onBack={() => setView(runState === 'active' ? { kind: 'queue' } : { destination: 'draft', kind: 'rooms' })} />
        ) : view.kind === 'manage' ? (
          <PrototypeManageView onBack={() => setView(runState === 'active' ? { kind: 'queue' } : { destination: 'draft', kind: 'rooms' })} />
        ) : view.kind === 'settings' ? (
          <RunSettingsEditor
            settings={view.settings}
            title={
              view.taskId
                ? tasks.find((task) => task.id === view.taskId)?.roomName ?? 'One-time settings'
                : 'One-time settings'
            }
            onApply={() => {
              if (view.taskId) {
                setTasks((current) =>
                  current.map((task) =>
                    task.id === view.taskId ? { ...task, settings: view.settings } : task,
                  ),
                );
              } else {
                setOneTimeSettings(view.settings);
              }
              setView(
                view.returnTo === 'review'
                  ? { kind: 'review' }
                  : { destination: runState === 'active' ? 'active' : 'draft', kind: 'rooms' },
              );
            }}
            onBack={() =>
              setView(
                view.returnTo === 'review'
                  ? { kind: 'review' }
                  : { destination: runState === 'active' ? 'active' : 'draft', kind: 'rooms' },
              )
            }
            onChange={(settings) => setView({ ...view, settings })}
          />
        ) : view.kind === 'review' ? (
          <>
            <PrototypeViewHeader
              onBack={() => {
                setSelectedRoomIds(tasks.map((task) => task.roomId));
                setView({ destination: 'draft', kind: 'rooms' });
              }}
              subtitle="Confirm rooms and one-time settings"
              title="Review this clean"
            />
            <PrototypeQueueList
              editable
              tasks={visibleTasks}
              onEditTask={(taskId) => {
                const task = tasks.find((candidate) => candidate.id === taskId);
                if (task) {
                  setView({
                    kind: 'settings',
                    returnTo: 'review',
                    settings: task.settings,
                    taskId,
                  });
                }
              }}
              onRemoveTask={(taskId) =>
                setTasks((current) => current.filter((task) => task.id !== taskId))
              }
            />
            <div className="ha-vacuum-scheduler-ux-footer-actions">
              <span>{tasks.length} rooms queued</span>
              <button
                className="ha-vacuum-scheduler-action-button ha-vacuum-scheduler-ux-primary-action"
                disabled={tasks.length === 0}
                type="button"
                onClick={() => {
                  void actions.cleanSelectedRooms(tasks.map((task) => task.roomId));
                  setRunState('active');
                  setPaused(false);
                  setView({ kind: 'queue' });
                }}
              >
                Start cleaning
              </button>
            </div>
          </>
        ) : view.kind === 'queue' ? (
          <>
            <PrototypeCardHeader
              onOpenManage={() => setView({ kind: 'manage' })}
              onOpenSchedule={() => setView({ kind: 'schedule' })}
              subtitle={
                paused
                  ? `Paused in ${currentRoom?.roomName ?? 'current room'}`
                  : `Cleaning ${currentRoom?.roomName ?? 'selected rooms'} · 62% battery`
              }
            />
            <PrototypeStatusSummary
              stateLabel={paused ? 'Paused' : 'Cleaning'}
              onOpen={() => setView({ kind: 'manage' })}
            />
            <section data-layout-id="current-run">
              <div className="ha-vacuum-scheduler-section-head">
                <div>
                  <h3>{paused ? 'Cleaning paused' : 'Cleaning now'}</h3>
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
                      setSelectedRoomIds(tasks.map((task) => task.roomId));
                      setView({ destination: 'draft', kind: 'rooms' });
                    }}
                  >
                    Cancel
                  </button>
                </div>
              </div>
              <div className="ha-vacuum-scheduler-run-meta">
                <span>{paused ? 'Vacuum paused' : 'Started 10:42'}</span>
                <span>0/{visibleTasks.length} rooms done</span>
              </div>
              <PrototypeQueueList
                tasks={visibleTasks}
                onSkipTask={(taskId) =>
                  setTasks((current) => current.filter((task) => task.id !== taskId))
                }
                onDeferTask={(taskId) => {
                  const deferredTask = tasks.find((task) => task.id === taskId);
                  if (deferredTask) {
                    setTasks((current) => [
                      ...current.filter((task) => task.id !== taskId),
                      deferredTask,
                    ]);
                  }
                }}
              />
            </section>
            <div className="ha-vacuum-scheduler-ux-footer-actions">
              <span>{Math.max(visibleTasks.length - 1, 0)} rooms remaining</span>
              <button
                className="ha-vacuum-scheduler-action-button ha-vacuum-scheduler-ux-primary-action"
                disabled={queuedRoomIds.length === rooms.length}
                type="button"
                onClick={() => {
                  setSelectedRoomIds([]);
                  setView({ destination: 'active', kind: 'rooms' });
                }}
              >
                Add rooms
              </button>
            </div>
          </>
        ) : (
          <>
            {view.destination === 'active' ? (
              <PrototypeViewHeader
                onBack={() => setView({ kind: 'queue' })}
                subtitle="Selected rooms join the end of the active queue"
                title="Add rooms"
              />
            ) : (
              <PrototypeCardHeader
                onOpenManage={() => setView({ kind: 'manage' })}
                onOpenSchedule={() => setView({ kind: 'schedule' })}
                subtitle={`${dueRooms.length} rooms due · ${selectedRoomIds.length} selected`}
              />
            )}

            {view.destination === 'draft' ? (
              <div className="ha-vacuum-scheduler-ux-footer-actions">
                <span>{dueRooms.length} rooms are due today</span>
                <button
                  className="ha-vacuum-scheduler-action-button"
                  disabled={dueRooms.length === 0}
                  type="button"
                  onClick={() => {
                    void actions.cleanDue();
                    setTasks(dueRooms.map(taskFromRoom));
                    setRunState('active');
                    setPaused(false);
                    setView({ kind: 'queue' });
                  }}
                >
                  <ha-icon icon="mdi:clock-fast"></ha-icon>
                  Clean due now
                </button>
              </div>
            ) : null}

            <section>
              <div className="ha-vacuum-scheduler-section-head">
                <div>
                  <h3>{view.destination === 'active' ? 'Choose more rooms' : 'Room tray'}</h3>
                  <p>Room defaults apply unless you set this clean</p>
                </div>
                <button
                  className="ha-vacuum-scheduler-action-button"
                  type="button"
                  onClick={() =>
                    setView({
                      kind: 'settings',
                      returnTo: 'rooms',
                      settings: oneTimeSettings ?? {
                        mode: 'vacuum_mop',
                        mopPasses: 2,
                        suctionLevel: 2,
                        waterLevel: 2,
                      },
                    })
                  }
                >
                  <ha-icon icon="mdi:tune"></ha-icon>
                  {oneTimeSettings ? runSettingsSummary(oneTimeSettings) : 'One-time settings'}
                </button>
              </div>
              {view.destination === 'draft' ? (
                <SegmentedControl<RoomTilesSelectionMode>
                  ariaLabel="Room selection mode"
                  className="ha-vacuum-scheduler-ux-tabs"
                  options={[
                    { content: 'Single room', value: 'single' },
                    { content: 'Multiple rooms', value: 'multiple' },
                  ]}
                  value={selectionMode}
                  onChange={(mode) => {
                    if (!Array.isArray(mode)) {
                      setSelectionMode(mode);
                      if (mode === 'single') setSelectedRoomIds((current) => current.slice(0, 1));
                    }
                  }}
                />
              ) : null}
              <div className="ha-vacuum-scheduler-ux-room-grid">
                {rooms.map((room) => {
                  const alreadyQueued = queuedRoomIds.includes(room.id);
                  const selected = selectedRoomIds.includes(room.id);
                  return (
                    <button
                      aria-pressed={selected}
                      className={`ha-vacuum-scheduler-ux-room-tile${selected ? ' ha-vacuum-scheduler-selected' : ''}`}
                      disabled={view.destination === 'active' && alreadyQueued}
                      key={room.id}
                      type="button"
                      onClick={() =>
                        setSelectedRoomIds((current) => {
                          if (current.includes(room.id)) {
                            return current.filter((roomId) => roomId !== room.id);
                          }
                          return view.destination === 'draft' && selectionMode === 'single'
                            ? [room.id]
                            : [...current, room.id];
                        })
                      }
                    >
                      <ha-icon
                        icon={
                          alreadyQueued && view.destination === 'active'
                            ? 'mdi:playlist-check'
                            : selected
                              ? 'mdi:check-circle'
                              : room.due
                                ? 'mdi:clock-alert-outline'
                                : 'mdi:floor-plan'
                        }
                      ></ha-icon>
                      <strong>{room.name}</strong>
                      <span>
                        {alreadyQueued && view.destination === 'active'
                          ? 'Already in active queue'
                          : room.due
                            ? `Due today · last ${formatDate(room.last_cleaned)}`
                            : `Next ${formatDate(room.next_clean)} · every ${room.frequency_days}d`}
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>

            <div className="ha-vacuum-scheduler-ux-footer-actions">
              <span>
                {selectedRoomIds.length} selected
                {oneTimeSettings ? ` · ${runSettingsSummary(oneTimeSettings)}` : ' · room defaults'}
              </span>
              {oneTimeSettings ? (
                <button
                  className="ha-vacuum-scheduler-action-button"
                  type="button"
                  onClick={() => setOneTimeSettings(undefined)}
                >
                  Use defaults
                </button>
              ) : null}
              <button
                className="ha-vacuum-scheduler-action-button ha-vacuum-scheduler-ux-primary-action"
                disabled={selectedRoomIds.length === 0}
                type="button"
                onClick={() => {
                  const selectedRooms = rooms.filter((room) => selectedRoomIds.includes(room.id));
                  const selectedTasks = selectedRooms.map((room, index): PrototypeTask => ({
                    ...taskFromRoom(room, tasks.length + index),
                    settings: oneTimeSettings ?? settingsFromRoom(room),
                  }));
                  if (view.destination === 'active') {
                    setTasks((current) => [...current, ...selectedTasks]);
                    setSelectedRoomIds([]);
                    setView({ kind: 'queue' });
                    return;
                  }
                  setTasks(selectedTasks);
                  setView({ kind: 'review' });
                }}
              >
                {view.destination === 'active' ? 'Append to queue' : 'Review selection'}
              </button>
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
            setView({ kind: 'queue' });
          }}
          onSendHome={() => {
            void actions.sendVacuumHome();
            setErrorVisible(false);
            setRunState('idle');
            setPaused(false);
            setSelectedRoomIds([]);
            setView({ destination: 'draft', kind: 'rooms' });
          }}
        />
      </div>
    </PrototypeStage>
  );
};

export default RoomTilesPrototype;
