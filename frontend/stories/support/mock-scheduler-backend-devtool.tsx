import { useEffect, useMemo, useState } from 'preact/hooks';
import type { MockSchedulerBackendAction } from '../../src/state/backends/mock-scheduler-backend';

interface MockSchedulerBackendDevtoolProps {
  backend: {
    getArtificialDelay: () => { delayMs: number; jitterMs: number };
    getActionHistory: () => MockSchedulerBackendAction[];
    setArtificialDelay: (delayMs: number, jitterMs: number) => void;
    subscribeToActions: (listener: (entry: MockSchedulerBackendAction) => void) => () => void;
  };
}

function formatJson(value: unknown): string {
  try {
    return JSON.stringify(value, null, 2);
  } catch {
    return String(value);
  }
}

const MAX_VIEWABLE_ACTIONS = 50;

function clampDelay(value: number): number {
  if (!Number.isFinite(value)) {
    return 0;
  }
  return Math.max(0, Math.floor(value));
}

export const MockSchedulerBackendDevtool = ({ backend }: MockSchedulerBackendDevtoolProps) => {
  const initialDelay = backend.getArtificialDelay();
  const [delayMs, setDelayMs] = useState(initialDelay.delayMs);
  const [jitterMs, setJitterMs] = useState(initialDelay.jitterMs);
  const [actions, setActions] = useState<MockSchedulerBackendAction[]>(() =>
    backend.getActionHistory().slice(-MAX_VIEWABLE_ACTIONS),
  );

  useEffect(() => {
    setActions(backend.getActionHistory().slice(-MAX_VIEWABLE_ACTIONS));
  }, [backend]);

  useEffect(() => {
    const unsubscribe = backend.subscribeToActions((entry) => {
      setActions((current) => {
        const next = [...current, entry];
        return next.slice(-MAX_VIEWABLE_ACTIONS);
      });
    });
    return unsubscribe;
  }, [backend]);

  useEffect(() => {
    setDelayMs(clampDelay(backend.getArtificialDelay().delayMs));
    setJitterMs(clampDelay(backend.getArtificialDelay().jitterMs));
  }, [backend]);

  const actionRows = useMemo(
    () =>
      actions.map((entry) => (
        <li key={entry.id} style={{ border: '1px solid #d1d5db', borderRadius: 6, padding: 8 }}>
          <div
            style={{
              alignItems: 'center',
              display: 'flex',
              justifyContent: 'space-between',
              gap: 8,
            }}
          >
            <strong>{entry.type}</strong>
            <small>{entry.timestamp}</small>
          </div>
          <details>
            <summary>payload</summary>
            <pre style={{ fontSize: 11, marginTop: 4 }}>{formatJson(entry.payload)}</pre>
          </details>
          {entry.previousState !== undefined || entry.nextState !== undefined ? (
            <details>
              <summary>state diff</summary>
              <pre style={{ fontSize: 11, marginTop: 4 }}>
                {formatJson({
                  previousState: entry.previousState,
                  nextState: entry.nextState,
                })}
              </pre>
            </details>
          ) : null}
        </li>
      )),
    [actions],
  );

  return (
    <div
      style={{
        marginTop: 12,
        fontFamily: 'monospace',
        fontSize: 12,
      }}
    >
      <div style={{ alignItems: 'center', display: 'flex', gap: 12, marginBottom: 10 }}>
        <strong>Mock store devtool</strong>
        <label>
          Delay ms
          <input
            type="number"
            min="0"
            value={delayMs}
            onInput={(event) => {
              const target = event.currentTarget;
              const nextDelay = clampDelay(Number(target.value));
              setDelayMs(nextDelay);
            }}
            style={{ marginLeft: 6, width: 80 }}
          />
        </label>
        <label>
          Jitter ms
          <input
            type="number"
            min="0"
            value={jitterMs}
            onInput={(event) => {
              const target = event.currentTarget;
              const nextJitter = clampDelay(Number(target.value));
              setJitterMs(nextJitter);
            }}
            style={{ marginLeft: 6, width: 80 }}
          />
        </label>
        <button
          type="button"
          onClick={() => backend.setArtificialDelay(delayMs, jitterMs)}
          style={{ cursor: 'pointer' }}
        >
          Apply
        </button>
      </div>
      <div>
        <strong>Actions ({actions.length})</strong>
        <ul
          style={{
            display: 'grid',
            gap: 8,
            listStyle: 'none',
            margin: '8px 0',
            maxHeight: 220,
            overflow: 'auto',
            padding: 0,
          }}
        >
          {actionRows}
        </ul>
      </div>
    </div>
  );
};
