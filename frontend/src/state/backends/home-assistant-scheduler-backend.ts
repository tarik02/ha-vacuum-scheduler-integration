import {
  normalizeVacuumSchedulerCardConfig,
  type NormalizedVacuumSchedulerCardConfig,
} from '../../card-config';
import type {
  VacuumSchedulerPlanStep,
  VacuumSchedulerRoom,
  VacuumSchedulerRunSource,
  VacuumSchedulerState,
  VacuumSchedulerSummary,
} from '../../domain';
import { sendSchedulerCommand, type HomeAssistantWithConnection } from '../../ha-client';
import type {
  SchedulerBackend,
  SchedulerBackendSeedState,
  VacuumSchedulerGlobalPatch,
} from './scheduler-backend';

const resolveSchedulerId = (
  summaries: VacuumSchedulerSummary[],
  configuredSchedulerId: string | undefined,
): string | undefined =>
  configuredSchedulerId
    ? (summaries.find(
        (entry) =>
          entry.scheduler_id === configuredSchedulerId || entry.entity_id === configuredSchedulerId,
      )?.scheduler_id ?? summaries[0]?.scheduler_id)
    : summaries[0]?.scheduler_id;

export class HomeAssistantSchedulerBackend implements SchedulerBackend {
  private readonly config: NormalizedVacuumSchedulerCardConfig;

  private readonly listeners = new Set<(state: SchedulerBackendSeedState) => void>();

  private hass: HomeAssistantWithConnection;

  private state: SchedulerBackendSeedState;

  constructor(hass: HomeAssistantWithConnection, config: NormalizedVacuumSchedulerCardConfig) {
    this.hass = hass;
    this.config = normalizeVacuumSchedulerCardConfig(config);
    this.state = this.resolveFromHassState(this.config.selected_scheduler_id);
  }

  getState = (): SchedulerBackendSeedState => {
    return this.state;
  };

  updateHass = (hass: HomeAssistantWithConnection): void => {
    this.hass = hass;
    this.resolveAndPublishState();
  };

  subscribe = (listener: (state: SchedulerBackendSeedState) => void): (() => void) => {
    this.listeners.add(listener);
    listener(this.state);
    return () => {
      this.listeners.delete(listener);
    };
  };

  async updateGlobal(
    schedulerId: string,
    config: VacuumSchedulerGlobalPatch,
  ): Promise<VacuumSchedulerState> {
    return await this.sendCommand(schedulerId, {
      type: 'vacuum_scheduler/update_global',
      config,
    });
  }

  async updateRoom(
    schedulerId: string,
    roomId: string,
    patch: Partial<VacuumSchedulerRoom>,
  ): Promise<VacuumSchedulerState> {
    return await this.sendCommand(schedulerId, {
      type: 'vacuum_scheduler/update_room',
      room_id: roomId,
      config: patch,
    });
  }

  async markRoomClean(schedulerId: string, roomId: string): Promise<VacuumSchedulerState> {
    return await this.sendCommand(schedulerId, {
      type: 'vacuum_scheduler/mark_room_clean',
      room_ids: [roomId],
    });
  }

  async skipRoomToday(schedulerId: string, roomId: string): Promise<VacuumSchedulerState> {
    return await this.sendCommand(schedulerId, {
      type: 'vacuum_scheduler/skip_rooms_today',
      room_ids: [roomId],
    });
  }

  async dismissToday(schedulerId: string): Promise<VacuumSchedulerState> {
    return await this.sendCommand(schedulerId, {
      type: 'vacuum_scheduler/dismiss_today',
    });
  }

  async previewPlan(
    schedulerId: string,
    roomIds: string[],
  ): Promise<VacuumSchedulerPlanStep[]> {
    return await sendSchedulerCommand<VacuumSchedulerPlanStep[]>(
      this.hass,
      {
        type: 'vacuum_scheduler/preview_plan',
        room_ids: roomIds,
      },
      schedulerId,
    );
  }

  async startPlan(
    schedulerId: string,
    source: VacuumSchedulerRunSource,
    steps: VacuumSchedulerPlanStep[],
  ): Promise<VacuumSchedulerState> {
    return await this.sendCommand(schedulerId, {
      type: 'vacuum_scheduler/start_plan',
      source,
      steps,
    });
  }

  async appendSteps(
    schedulerId: string,
    runId: string,
    steps: VacuumSchedulerPlanStep[],
  ): Promise<VacuumSchedulerState> {
    return await this.sendCommand(schedulerId, {
      type: 'vacuum_scheduler/append_steps',
      run_id: runId,
      steps,
    });
  }

  async reorderPendingSteps(
    schedulerId: string,
    runId: string,
    stepIds: string[],
  ): Promise<VacuumSchedulerState> {
    return await this.sendCommand(schedulerId, {
      type: 'vacuum_scheduler/reorder_pending_steps',
      run_id: runId,
      step_ids: stepIds,
    });
  }

  async removePendingStep(
    schedulerId: string,
    runId: string,
    stepId: string,
  ): Promise<VacuumSchedulerState> {
    return await this.sendCommand(schedulerId, {
      type: 'vacuum_scheduler/remove_pending_step',
      run_id: runId,
      step_id: stepId,
    });
  }

  async skipCurrentStep(
    schedulerId: string,
    runId: string,
    stepId: string,
  ): Promise<VacuumSchedulerState> {
    return await this.sendCommand(schedulerId, {
      type: 'vacuum_scheduler/skip_current_step',
      run_id: runId,
      step_id: stepId,
    });
  }

  async markCurrentStepDone(
    schedulerId: string,
    runId: string,
    stepId: string,
  ): Promise<VacuumSchedulerState> {
    return await this.sendCommand(schedulerId, {
      type: 'vacuum_scheduler/mark_current_step_done',
      run_id: runId,
      step_id: stepId,
    });
  }

  async pauseActiveRun(schedulerId: string, runId: string): Promise<VacuumSchedulerState> {
    return await this.sendCommand(schedulerId, {
      type: 'vacuum_scheduler/pause_run',
      run_id: runId,
    });
  }

  async resumeActiveRun(schedulerId: string, runId: string): Promise<VacuumSchedulerState> {
    return await this.sendCommand(schedulerId, {
      type: 'vacuum_scheduler/resume_run',
      run_id: runId,
    });
  }

  async cancelActiveRun(schedulerId: string, runId: string): Promise<VacuumSchedulerState> {
    return await this.sendCommand(schedulerId, {
      type: 'vacuum_scheduler/cancel_run',
      run_id: runId,
    });
  }

  async sendVacuumHome(schedulerId: string, runId: string): Promise<VacuumSchedulerState> {
    return await this.sendCommand(schedulerId, {
      type: 'vacuum_scheduler/send_home',
      run_id: runId,
    });
  }

  private async sendCommand(
    schedulerId: string,
    command: { type: string } & Record<string, unknown>,
  ): Promise<VacuumSchedulerState> {
    const schedulerState = await sendSchedulerCommand<VacuumSchedulerState>(
      this.hass,
      command,
      schedulerId,
    );
    this.state = {
      ...this.state,
      selectedSchedulerId: schedulerState.scheduler_id ?? schedulerId,
      schedulerState,
      loading: false,
      errorMessage: undefined,
      hasLoadedInitialState: true,
    };
    this.notify();
    return schedulerState;
  }

  private notify(): void {
    for (const listener of this.listeners) {
      listener(this.state);
    }
  }

  private resolveAndPublishState(): void {
    try {
      this.state = this.resolveFromHassState(this.state.selectedSchedulerId);
      this.notify();
    } catch (error) {
      const errorMessage = `Home Assistant state refresh failed: ${this.formatError(error)}`;
      console.error(errorMessage, error);
      this.state = {
        ...this.state,
        loading: false,
        errorMessage,
        hasLoadedInitialState: true,
      };
      this.notify();
    }
  }

  private formatError(error: unknown): string {
    if (error instanceof Error) {
      return error.message;
    }
    return String(error);
  }

  private resolveFromHassState(selectedSchedulerId: string | undefined): SchedulerBackendSeedState {
    const rawStates = this.hass.states;
    const rawEntities = this.hass.entities;

    const summaries: VacuumSchedulerSummary[] = [];
    const summariesById = new Map<string, VacuumSchedulerSummary>();

    for (const [entityId, entity] of Object.entries(rawEntities ?? {})) {
      if (entity?.platform !== 'vacuum_scheduler') {
        continue;
      }
      const schedulerEntityId = entity.entity_id ?? entityId;
      const attributes = this.readStateAttributes(rawStates?.[schedulerEntityId]);
      const schedulerId =
        typeof attributes?.scheduler_id === 'string' ? attributes.scheduler_id : schedulerEntityId;
      const vacuumEntity =
        typeof attributes?.vacuum_entity === 'string' ? attributes.vacuum_entity : '';
      summariesById.set(schedulerId, {
        entity_id: schedulerEntityId,
        scheduler_id: schedulerId,
        title:
          (typeof attributes?.scheduler_name === 'string' ? attributes.scheduler_name : entity.name) ??
          schedulerId,
        vacuum_entity: vacuumEntity,
      });
    }

    for (const [entityId, stateValue] of Object.entries(rawStates ?? {})) {
      if (!stateValue || typeof stateValue !== 'object') {
        continue;
      }
      const attributes = this.readStateAttributes(stateValue);
      if (!attributes) {
        continue;
      }
      const schedulerId =
        typeof attributes.scheduler_id === 'string' ? attributes.scheduler_id : '';
      const vacuumEntity =
        typeof attributes.vacuum_entity === 'string' ? attributes.vacuum_entity : '';
      if (!schedulerId || !vacuumEntity) {
        continue;
      }
      summariesById.set(schedulerId, {
        entity_id: entityId,
        scheduler_id: schedulerId,
        title:
          typeof attributes.scheduler_name === 'string' ? attributes.scheduler_name : schedulerId,
        vacuum_entity: vacuumEntity,
      });
    }
    summaries.push(...summariesById.values());

    if (summaries.length === 0) {
      return {
        config: this.config,
        summaries,
        selectedSchedulerId,
        schedulerState: undefined,
        loading: false,
        errorMessage: 'No vacuum schedulers are configured.',
        hasLoadedInitialState: true,
      };
    }
    const schedulerId = resolveSchedulerId(
      summaries,
      selectedSchedulerId ?? this.config.selected_scheduler_id,
    );
    const schedulerState =
      schedulerId === undefined
        ? undefined
        : this.resolveSchedulerState(rawStates, summaries, schedulerId);
    const errorMessage =
      schedulerState === undefined ? 'Selected scheduler is unavailable.' : undefined;
    return {
      config: this.config,
      summaries,
      selectedSchedulerId: schedulerState?.scheduler_id ?? schedulerId,
      schedulerState,
      loading: false,
      errorMessage,
      hasLoadedInitialState: true,
    };
  }

  private readStateAttributes(stateValue: unknown): Record<string, unknown> | undefined {
    if (!stateValue || typeof stateValue !== 'object') {
      return undefined;
    }
    const attributes = (stateValue as { attributes?: unknown }).attributes;
    return attributes && typeof attributes === 'object'
      ? (attributes as Record<string, unknown>)
      : undefined;
  }

  private resolveSchedulerState(
    rawStates: Record<string, unknown> | undefined,
    summaries: VacuumSchedulerSummary[],
    schedulerId: string,
  ): VacuumSchedulerState | undefined {
    const selectedSummary = summaries.find((summary) => summary.scheduler_id === schedulerId);
    const selectedEntityId = selectedSummary?.entity_id;
    const selectedAttributes = this.readStateAttributes(
      selectedEntityId === undefined ? undefined : rawStates?.[selectedEntityId],
    );
    if (selectedAttributes) {
      return selectedAttributes as unknown as VacuumSchedulerState;
    }

    for (const stateValue of Object.values(rawStates ?? {})) {
      const attributes = this.readStateAttributes(stateValue);
      if (attributes?.scheduler_id === schedulerId) {
        return attributes as unknown as VacuumSchedulerState;
      }
    }
    return undefined;
  }
}
