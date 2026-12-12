import { useEffect, useEffectEvent } from 'react';

/** Calls `callback` once after `delayMs`; `null` disables it. Restarts when the delay changes. */
export function useTimeout(callback: () => void, delayMs: number | null): void {
  // The latest callback, without restarting the timer when the caller passes a new one.
  const fire = useEffectEvent(callback);

  useEffect(() => {
    if (delayMs === null) return;
    const timer = window.setTimeout(() => {
      fire();
    }, delayMs);
    return () => {
      window.clearTimeout(timer);
    };
  }, [delayMs]);
}
