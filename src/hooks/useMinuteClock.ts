import { useEffect, useState } from 'react';
import { msUntilNextMinute } from '@/lib/formatClock';

/** The current time, re-rendering once per minute, on the minute (the clock shows no seconds). */
export function useMinuteClock(): Date {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setNow(new Date());
    }, msUntilNextMinute(now));
    return () => {
      window.clearTimeout(timer);
    };
  }, [now]);

  return now;
}
