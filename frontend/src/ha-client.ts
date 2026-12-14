import * as v from 'valibot';
import messages from './messages.json';
import { schedulerSchema, type VacuumSchedulerState } from './domain';

export interface HomeAssistantWithConnection {
  language?: string;
  locale?: { language?: string };
  connection?: {
    sendMessagePromise: (message: Record<string, unknown>) => Promise<unknown>;
    subscribeMessage: (
      callback: (event: unknown) => void,
      message: Record<string, unknown>,
    ) => Promise<() => void>;
  };
}

const failure = v.object({ code: v.string(), message: v.string() });
export function errorCode(error: unknown): string {
  const parsed = v.safeParse(failure, error);
  if (parsed.success) {
    const { code } = parsed.output;
    return Object.hasOwn(messages, code) ? code : 'service_failed';
  }
  if (v.isValiError(error)) return 'invalid_state';
  return 'connection_failed';
}

export function subscribeSchedulers(
  hass: HomeAssistantWithConnection,
  onUpdate: (schedulers: VacuumSchedulerState[], error?: string) => void,
) {
  let closed = false;
  let unsubscribe: (() => void) | undefined;
  if (!hass.connection) {
    onUpdate([], 'connection_failed');
  } else {
    void hass.connection
      .subscribeMessage(
        (event) => {
          if (closed) return;
          const parsed = v.safeParse(v.array(schedulerSchema), event);
          if (parsed.success) onUpdate(parsed.output);
          else onUpdate([], 'invalid_state');
        },
        { type: 'vacuum_scheduler/subscribe' },
      )
      .then((stop) => {
        if (closed) stop();
        else unsubscribe = stop;
      })
      .catch((error: unknown) => {
        if (!closed) onUpdate([], errorCode(error));
      });
  }
  return () => {
    closed = true;
    unsubscribe?.();
  };
}
