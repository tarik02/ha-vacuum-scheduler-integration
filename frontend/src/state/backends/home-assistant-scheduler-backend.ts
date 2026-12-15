import * as v from 'valibot';
import type { NormalizedVacuumSchedulerCardConfig } from '../../card-config';
import { schedulerSchema, planStep, type VacuumSchedulerState } from '../../domain';
import { subscribeSchedulers, type HomeAssistantWithConnection } from '../../ha-client';

export interface SchedulerSnapshot {
  config: NormalizedVacuumSchedulerCardConfig;
  schedulerState?: VacuumSchedulerState;
  connectionError?: string;
  connecting: boolean;
}

export class HomeAssistantSchedulerBackend {
  private state: SchedulerSnapshot;
  private stop?: () => void;
  private readonly listeners = new Set<(state: SchedulerSnapshot) => void>();
  constructor(
    private hass: HomeAssistantWithConnection,
    config: NormalizedVacuumSchedulerCardConfig,
  ) {
    this.state = { config, connecting: true };
  }
  getState = () => this.state;

  private publish(state: SchedulerSnapshot) {
    this.state = state;
    for (const listener of this.listeners) listener(state);
  }
  private connect() {
    const { config } = this.state;
    this.stop = subscribeSchedulers(this.hass, (schedulers, error) => {
      const selected = config.selected_scheduler_id;
      const schedulerState = selected
        ? schedulers.find((item) => item.scheduler_id === selected)
        : schedulers.length === 1
          ? schedulers[0]
          : undefined;
      const connectionError =
        error ??
        (schedulerState
          ? undefined
          : !selected && schedulers.length > 1
            ? 'select_scheduler'
            : 'scheduler_unavailable');
      this.publish({ config, schedulerState, connectionError, connecting: false });
    });
  }
  updateHass(hass: HomeAssistantWithConnection) {
    const changed = this.hass.connection !== hass.connection;
    this.hass = hass;
    if (!changed) return;
    this.stop?.();
    this.publish({ config: this.state.config, connecting: true });
    if (this.listeners.size) this.connect();
  }
  subscribe(listener: (state: SchedulerSnapshot) => void) {
    this.listeners.add(listener);
    if (this.listeners.size === 1) this.connect();
    return () => {
      this.listeners.delete(listener);
      if (this.listeners.size === 0) this.stop?.();
    };
  }
  private async request(schedulerId: string, name: string, data: Record<string, unknown>) {
    const connection = this.hass.connection;
    if (!connection || schedulerId !== this.state.schedulerState?.scheduler_id)
      throw new Error('Scheduler unavailable');
    return await connection.sendMessagePromise({
      type: 'vacuum_scheduler/' + name,
      scheduler_id: schedulerId,
      ...data,
    });
  }
  async execute(id: string, name: string, data: Record<string, unknown>) {
    const result = v.parse(schedulerSchema, await this.request(id, name, data));
    if (result.scheduler_id !== id) throw new Error('Unexpected scheduler');
    return result;
  }
  async previewPlan(id: string, roomIds: string[]) {
    return v.parse(
      v.array(planStep),
      await this.request(id, 'preview_plan', { room_ids: roomIds }),
    );
  }
}
