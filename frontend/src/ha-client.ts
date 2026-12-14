import type { VacuumSchedulerState, VacuumSchedulerSummary } from './domain';

export interface HomeAssistantWithConnection {
  language?: string;
  locale?: { language?: string };
  callService?: (
    domain: string,
    service: string,
    serviceData?: Record<string, unknown>,
  ) => Promise<unknown> | unknown;
  connection?: {
    sendMessagePromise?: <T>(message: Record<string, unknown>) => Promise<T>;
    subscribeEvents?: (
      callback: (event: Record<string, unknown>) => void,
      eventType?: string,
    ) => (() => void) | Promise<() => void>;
  };
  entities?: Record<
    string,
    {
      entity_id?: string;
      name?: string;
      platform?: string;
    }
  >;
  states?: Record<string, unknown>;
}

export async function fetchSchedulerState(
  hass: HomeAssistantWithConnection | undefined,
  schedulerId?: string,
): Promise<VacuumSchedulerState> {
  const connection = hass?.connection;
  if (!connection?.sendMessagePromise) {
    throw new Error('Home Assistant websocket API is unavailable.');
  }
  return await connection.sendMessagePromise<VacuumSchedulerState>({
    type: 'vacuum_scheduler/get_state',
    ...(schedulerId === undefined ? {} : { scheduler_id: schedulerId }),
  });
}

export async function fetchSchedulerList(
  hass: HomeAssistantWithConnection | undefined,
): Promise<VacuumSchedulerSummary[]> {
  const connection = hass?.connection;
  if (!connection?.sendMessagePromise) {
    throw new Error('Home Assistant websocket API is unavailable.');
  }
  return await connection.sendMessagePromise<VacuumSchedulerSummary[]>({
    type: 'vacuum_scheduler/list',
  });
}

export async function sendSchedulerCommand<T>(
  hass: HomeAssistantWithConnection | undefined,
  message: Record<string, unknown>,
  schedulerId?: string,
): Promise<T> {
  const connection = hass?.connection;
  if (!connection?.sendMessagePromise) {
    throw new Error('Home Assistant websocket API is unavailable.');
  }
  try {
    return await connection.sendMessagePromise<T>({
      ...message,
      ...(schedulerId === undefined ? {} : { scheduler_id: schedulerId }),
    });
  } catch (error) {
    // HA rejects failed commands with the WebSocket response's {code, message}.
    if (error instanceof Object && 'code' in error && 'message' in error) {
      throw new Error(String(error.message));
    }
    throw error;
  }
}
