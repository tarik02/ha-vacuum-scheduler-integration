import { format } from 'date-fns';
import { useEffect, useState } from 'preact/hooks';

const DEFAULT_DATE_PATTERN = 'yyyy-MM-dd';

export function useCurrentDate(
  formatPattern: string = DEFAULT_DATE_PATTERN,
  updateIntervalMs = 60_000,
): string {
  const [now, setNow] = useState<Date>(() => new Date());

  useEffect(() => {
    setNow(new Date());
    if (updateIntervalMs <= 0) {
      return;
    }

    const interval = setInterval(() => {
      setNow(new Date());
    }, updateIntervalMs);

    return () => {
      clearInterval(interval);
    };
  }, [updateIntervalMs]);

  return format(now, formatPattern);
}
