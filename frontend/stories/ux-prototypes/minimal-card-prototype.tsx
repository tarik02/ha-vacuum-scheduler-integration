import { useMemo, useState } from 'preact/hooks';

import RoomCard from '../../src/sections/RoomCard';
import VacuumStatusSection from '../../src/sections/VacuumStatusSection';
import { useVacuumSchedulerCardStore } from '../../src/state/vacuum-scheduler-store';
import {
  compareRoomsForDisplay,
  formatDate,
} from '../../src/vacuum-scheduler-card-view-helpers';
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
import { taskFromRoom } from './prototype-types';

type MinimalView =
  | { kind: 'main' }
  | { kind: 'manage' }
  | { kind: 'settings' }
  | { kind: 'schedule' }
  | { kind: 'status' };

type MinimalRunState = Exclude<PrototypeDemoState, 'error'>;

const MinimalCardPrototype = () => {
  const rooms = usePrototypeRooms();
  const { actions } = useVacuumSchedulerCardStore();
  const [runState, setRunState] = useState<MinimalRunState>('idle');
  const [errorVisible, setErrorVisible] = useState(false);
  const [view, setView] = useState<MinimalView>({ kind: 'main' });
  const [selectedRoomIds, setSelectedRoomIds] = useState<string[]>([]);
  const [expandedRoomIds, setExpandedRoomIds] = useState<string[]>([]);
  const [runSettings, setRunSettings] = useState<PrototypeRunSettings>({
    mode: 'vacuum_mop',
    mopPasses: 2,
    suctionLevel: 2,
    waterLevel: 2,
  });
  const [tasks, setTasks] = useState<PrototypeTask[]>(() =>
    rooms.filter((room) => room.due).map(taskFromRoom),
  );
  const [paused, setPaused] = useState(false);
  const dueRooms = rooms.filter((room) => room.due);
  const orderedRooms = useMemo(() => [...rooms].sort(compareRoomsForDisplay), [rooms]);
  const visibleRooms =
    runState === 'active'
      ? orderedRooms.filter((room) => !tasks.some((task) => task.roomId === room.id))
      : orderedRooms;
  const visibleTasks = useMemo(
    () =>
      tasks.map((task, index): PrototypeTask => ({
        ...task,
        status: runState === 'active' && index === 0 ? 'running' : 'pending',
      })),
    [runState, tasks],
  );

  const cleanOrAppendSelected = (): void => {
    const selectedRooms = visibleRooms.filter((room) => selectedRoomIds.includes(room.id));
    if (selectedRooms.length === 0) return;
    if (runState === 'active') {
      setTasks((current) => [
        ...current,
        ...selectedRooms.map((room, index) => ({
          ...taskFromRoom(room, current.length + index),
          settings: runSettings,
        })),
      ]);
      setSelectedRoomIds([]);
      return;
    }
    const nextTasks = selectedRooms.map((room, index) => ({
      ...taskFromRoom(room, index),
      settings: runSettings,
    }));
    setTasks(nextTasks);
    void actions.cleanSelectedRooms(selectedRooms.map((room) => room.id));
    setSelectedRoomIds([]);
    setRunState('active');
    setPaused(false);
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
        data-ux-composition="minimal-card"
      >
        {view.kind === 'schedule' ? (
          <PrototypeScheduleView onBack={() => setView({ kind: 'main' })} />
        ) : view.kind === 'manage' ? (
          <PrototypeManageView onBack={() => setView({ kind: 'main' })} />
        ) : view.kind === 'status' ? (
          <>
            <PrototypeViewHeader
              onBack={() => setView({ kind: 'main' })}
              subtitle="Live context for the current clean"
              title="Vacuum status"
            />
            <VacuumStatusSection />
          </>
        ) : view.kind === 'settings' ? (
          <RunSettingsEditor
            settings={runSettings}
            title={runState === 'active' ? 'Settings for added rooms' : 'One-time clean'}
            onApply={() => setView({ kind: 'main' })}
            onBack={() => setView({ kind: 'main' })}
            onChange={setRunSettings}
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
              <PrototypeStatusSummary
                stateLabel={paused ? 'Paused' : 'Cleaning'}
                onOpen={() => setView({ kind: 'status' })}
              />
            ) : null}

            <section data-layout-id="current-run">
              <div className="ha-vacuum-scheduler-section-head">
                <div>
                  <h3>{runState === 'active' ? 'Plan' : 'Due plan'}</h3>
                  <p>
                    {runState === 'active'
                      ? `${paused ? 'Paused' : 'In progress'} · 0/${visibleTasks.length} rooms done`
                      : 'Rooms due under the automatic schedule'}
                  </p>
                </div>
                <div className="ha-vacuum-scheduler-section-head-actions ha-vacuum-scheduler-timeline-actions">
                  {runState === 'active' ? (
                    <>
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
                          setSelectedRoomIds([]);
                        }}
                      >
                        Cancel
                      </button>
                    </>
                  ) : (
                    <>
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
                          setTasks(dueTasks);
                          void actions.cleanDue();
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
                    </>
                  )}
                </div>
              </div>

              {runState === 'active' ? (
                <PrototypeQueueList
                  tasks={visibleTasks}
                  onSkipTask={(taskId) =>
                    setTasks((current) => current.filter((task) => task.id !== taskId))
                  }
                  onDeferTask={(taskId) =>
                    setTasks((current) => {
                      const deferredTask = current.find((task) => task.id === taskId);
                      return deferredTask
                        ? [
                            ...current.filter((task) => task.id !== taskId),
                            deferredTask,
                          ]
                        : current;
                    })
                  }
                />
              ) : dueRooms.length > 0 ? (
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
            </section>

            <section data-layout-id="rooms-section">
              <div className="ha-vacuum-scheduler-section-head">
                <div>
                  <h3>{runState === 'active' ? 'Add rooms' : 'Rooms'}</h3>
                  <p>
                    {runState === 'active'
                      ? 'Append rooms without changing their saved schedules'
                      : 'Select rooms for a one-time clean or edit their schedule defaults'}
                  </p>
                </div>
                <div className="ha-vacuum-scheduler-section-head-actions">
                  <button
                    className="ha-vacuum-scheduler-action-button"
                    disabled={selectedRoomIds.length === 0}
                    type="button"
                    onClick={() => setView({ kind: 'settings' })}
                  >
                    One-time settings
                  </button>
                  <button
                    className="ha-vacuum-scheduler-action-button ha-vacuum-scheduler-ux-primary-action"
                    disabled={selectedRoomIds.length === 0}
                    type="button"
                    onClick={cleanOrAppendSelected}
                  >
                    {runState === 'active' ? 'Add selected' : 'Clean selected'}
                  </button>
                </div>
              </div>
              <div className="ha-vacuum-scheduler-rooms">
                {visibleRooms.length === 0 ? (
                  <div className="ha-vacuum-scheduler-empty ha-vacuum-scheduler-section-empty ha-vacuum-scheduler-rooms-empty">
                    <ha-icon icon="mdi:check-circle-outline"></ha-icon>
                    <strong>All rooms are already in this run</strong>
                  </div>
                ) : (
                  visibleRooms.map((room) => (
                    <RoomCard
                      expanded={expandedRoomIds.includes(room.id)}
                      kind="cleaning"
                      key={room.id}
                      loading={false}
                      room={room}
                      selected={selectedRoomIds.includes(room.id)}
                      skippedToday={Boolean(room.skipped_date)}
                      onMarkRoomClean={(selectedRoom) => actions.markRoomClean(selectedRoom)}
                      onSkipRoomToday={(selectedRoom) => actions.skipRoomToday(selectedRoom)}
                      onToggleRoomExpanded={(roomId) =>
                        setExpandedRoomIds((current) =>
                          current.includes(roomId)
                            ? current.filter((id) => id !== roomId)
                            : [...current, roomId],
                        )
                      }
                      onToggleSelected={(roomId, checked) =>
                        setSelectedRoomIds((current) =>
                          checked
                            ? [...current.filter((id) => id !== roomId), roomId]
                            : current.filter((id) => id !== roomId),
                        )
                      }
                      onUpdateRoom={(selectedRoom, patch) =>
                        actions.updateRoom(selectedRoom, patch)
                      }
                      onUpdateRoomValue={(selectedRoom, field, value) =>
                        actions.updateRoomValue(selectedRoom, field, value)
                      }
                    />
                  ))
                )}
              </div>
            </section>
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

export default MinimalCardPrototype;
