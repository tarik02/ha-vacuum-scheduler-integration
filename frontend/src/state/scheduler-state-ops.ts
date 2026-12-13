import type {
  VacuumSchedulerPlanStep,
  VacuumSchedulerRunSource,
  VacuumSchedulerRunStep,
  VacuumSchedulerState,
} from '../domain';

export function markRoomsClean(
  state: VacuumSchedulerState,
  roomIds: readonly string[],
  cleanedAt: string,
): VacuumSchedulerState {
  if (roomIds.length === 0) {
    return state;
  }
  const ids = new Set(roomIds);
  return {
    ...state,
    due_room_ids: state.due_room_ids.filter((roomId) => !ids.has(roomId)),
    rooms: state.rooms.map((room) =>
      ids.has(room.id)
        ? { ...room, due: false, skipped_date: null, last_cleaned: cleanedAt }
        : room,
    ),
  };
}

export function skipRoomsToday(
  state: VacuumSchedulerState,
  roomIds: readonly string[],
  skippedDate: string,
): VacuumSchedulerState {
  if (roomIds.length === 0) {
    return state;
  }
  const ids = new Set(roomIds);
  return {
    ...state,
    due_room_ids: state.due_room_ids.filter((roomId) => !ids.has(roomId)),
    rooms: state.rooms.map((room) =>
      ids.has(room.id) ? { ...room, skipped_date: skippedDate, due: false } : room,
    ),
  };
}

export function dismissToday(state: VacuumSchedulerState): VacuumSchedulerState {
  return {
    ...state,
    due_room_ids: [],
    last_skip_reason: 'All due rooms dismissed for today.',
    rooms: state.rooms.map((room) => (room.due ? { ...room, due: false } : room)),
  };
}

export function startCleaningPlan(
  state: VacuumSchedulerState,
  source: VacuumSchedulerRunSource,
  steps: readonly VacuumSchedulerPlanStep[],
  startedAt: string,
  runId: string,
): VacuumSchedulerState {
  if (state.active_run) {
    throw new Error('A cleaning run is already active.');
  }
  assertValidPlan(state, steps);
  const runSteps = buildRunSteps(state, steps, runId, 0);
  const firstStep = runSteps[0];
  return {
    ...state,
    active_run: {
      run_id: runId,
      source,
      started_at: startedAt,
      status: 'running',
      current_step_id: firstStep.step_id,
      steps: runSteps.map((step, index) =>
        index === 0 ? { ...step, status: 'running', started_at: startedAt } : step,
      ),
    },
  };
}

export function appendCleaningPlan(
  state: VacuumSchedulerState,
  runId: string,
  steps: readonly VacuumSchedulerPlanStep[],
): VacuumSchedulerState {
  const activeRun = requireActiveRun(state, runId);
  assertValidPlan(state, [
    ...activeRun.steps.map((step): VacuumSchedulerPlanStep =>
      step.kind === 'vacuum'
        ? {
            room_id: step.room_id,
            kind: step.kind,
            iterations: step.iterations,
            suction_level: step.suction_level,
          }
        : {
            room_id: step.room_id,
            kind: step.kind,
            water_volume: step.water_volume,
          },
    ),
    ...steps,
  ]);
  return {
    ...state,
    active_run: {
      ...activeRun,
      steps: [
        ...activeRun.steps,
        ...buildRunSteps(state, steps, runId, activeRun.steps.length),
      ],
    },
  };
}

export function reorderPendingRunSteps(
  state: VacuumSchedulerState,
  runId: string,
  stepIds: readonly string[],
): VacuumSchedulerState {
  const activeRun = requireActiveRun(state, runId);
  const pendingSteps = activeRun.steps.filter((step) => step.status === 'pending');
  const requestedIds = new Set(stepIds);
  if (
    requestedIds.size !== stepIds.length ||
    pendingSteps.length !== stepIds.length ||
    pendingSteps.some((step) => !requestedIds.has(step.step_id))
  ) {
    throw new Error('Pending steps changed. Refresh the queue and try again.');
  }
  const pendingById = new Map(pendingSteps.map((step) => [step.step_id, step]));
  let pendingIndex = 0;
  return {
    ...state,
    active_run: {
      ...activeRun,
      steps: activeRun.steps.map((step) => {
        if (step.status !== 'pending') {
          return step;
        }
        const nextStep = pendingById.get(stepIds[pendingIndex]);
        pendingIndex += 1;
        if (!nextStep) {
          throw new Error('Pending step order is invalid.');
        }
        return nextStep;
      }),
    },
  };
}

export function removePendingRunStep(
  state: VacuumSchedulerState,
  runId: string,
  stepId: string,
): VacuumSchedulerState {
  const activeRun = requireActiveRun(state, runId);
  const step = activeRun.steps.find((entry) => entry.step_id === stepId);
  if (!step || step.status !== 'pending') {
    throw new Error('Only pending steps can be removed.');
  }
  return {
    ...state,
    active_run: {
      ...activeRun,
      steps: activeRun.steps.filter((entry) => entry.step_id !== stepId),
    },
  };
}

export function finishCurrentRunStep(
  state: VacuumSchedulerState,
  runId: string,
  stepId: string,
  status: 'done' | 'skipped',
): VacuumSchedulerState {
  const activeRun = requireActiveRun(state, runId);
  if (activeRun.current_step_id !== stepId) {
    throw new Error('The active cleaning step changed.');
  }
  return {
    ...state,
    active_run: {
      ...activeRun,
      current_step_id: null,
      steps: activeRun.steps.map((step) =>
        step.step_id === stepId
          ? { ...step, finished_at: new Date().toISOString(), status }
          : step,
      ),
    },
  };
}

export function setActiveRunStatus(
  state: VacuumSchedulerState,
  runId: string,
  status: 'pause_requested' | 'resume_requested' | 'home_requested',
): VacuumSchedulerState {
  const activeRun = requireActiveRun(state, runId);
  return {
    ...state,
    active_run: {
      ...activeRun,
      status,
    },
  };
}

export function cancelActiveRun(state: VacuumSchedulerState, runId: string): VacuumSchedulerState {
  requireActiveRun(state, runId);
  return {
    ...state,
    active_run: null,
  };
}

function requireActiveRun(state: VacuumSchedulerState, runId: string) {
  if (!state.active_run || state.active_run.run_id !== runId) {
    throw new Error('The active cleaning run changed. Refresh and try again.');
  }
  return state.active_run;
}

function assertValidPlan(
  state: VacuumSchedulerState,
  steps: readonly VacuumSchedulerPlanStep[],
): void {
  if (steps.length === 0) {
    throw new Error('A cleaning plan needs at least one step.');
  }
  const roomIds = new Set(state.rooms.map((room) => room.id));
  const vacuumCounts = new Map<string, number>();
  const mopCounts = new Map<string, number>();
  for (const step of steps) {
    if (!roomIds.has(step.room_id)) {
      throw new Error(`Unknown room: ${step.room_id}.`);
    }
    if (step.kind === 'vacuum') {
      if (
        !Number.isInteger(step.iterations) ||
        step.iterations < 1 ||
        step.iterations > 4 ||
        !Number.isInteger(step.suction_level) ||
        step.suction_level < 0 ||
        step.suction_level > 3
      ) {
        throw new Error(`Invalid vacuum settings for ${step.room_id}.`);
      }
      vacuumCounts.set(step.room_id, (vacuumCounts.get(step.room_id) ?? 0) + 1);
      continue;
    }
    if (
      !Number.isInteger(step.water_volume) ||
      step.water_volume < 1 ||
      step.water_volume > 5
    ) {
      throw new Error(`Invalid mop settings for ${step.room_id}.`);
    }
    mopCounts.set(step.room_id, (mopCounts.get(step.room_id) ?? 0) + 1);
  }
  if ([...vacuumCounts.values()].some((count) => count > 1)) {
    throw new Error('A room can have at most one vacuum step.');
  }
  if ([...mopCounts.values()].some((count) => count > 2)) {
    throw new Error('A room can have at most two mop steps.');
  }
}

function buildRunSteps(
  state: VacuumSchedulerState,
  steps: readonly VacuumSchedulerPlanStep[],
  runId: string,
  offset: number,
): VacuumSchedulerRunStep[] {
  const roomsById = new Map(state.rooms.map((room) => [room.id, room]));
  return steps.map((step, index): VacuumSchedulerRunStep => {
    const room = roomsById.get(step.room_id);
    if (!room) {
      throw new Error(`Unknown room: ${step.room_id}.`);
    }
    const base: Pick<
      VacuumSchedulerRunStep,
      'step_id' | 'room_id' | 'room_name' | 'segment_id' | 'status'
    > = {
      step_id: `step-${runId}-${offset + index}`,
      room_id: room.id,
      room_name: room.name,
      segment_id: room.segment_id,
      status: 'pending',
    };
    return step.kind === 'vacuum'
      ? {
          ...base,
          kind: step.kind,
          iterations: step.iterations,
          suction_level: step.suction_level,
        }
      : {
          ...base,
          kind: step.kind,
          water_volume: step.water_volume,
        };
  });
}
