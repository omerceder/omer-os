import { useEffect, useEffectEvent } from 'react';

const ACTIVITY_EVENTS = [
  'pointerdown',
  'pointermove',
  'keydown',
  'wheel',
  'touchstart',
  'scroll',
] as const;

/**
 * Calls `onIdle` once the visitor has done nothing (no pointer, key, wheel, touch or scroll) for
 * `timeoutMs`. Any activity restarts the wait; `null` turns it off.
 */
export function useIdle(onIdle: () => void, timeoutMs: number | null): void {
  // The latest callback, without re-subscribing when the caller passes a new one.
  const handle = useEffectEvent(onIdle);

  useEffect(() => {
    if (timeoutMs === null) return;
    const fire = (): void => {
      handle();
    };
    let timer = window.setTimeout(fire, timeoutMs);
    const restart = (): void => {
      window.clearTimeout(timer);
      timer = window.setTimeout(fire, timeoutMs);
    };
    // Capture, so scrolling inside a window (scroll doesn't bubble) still counts as activity.
    for (const type of ACTIVITY_EVENTS) {
      window.addEventListener(type, restart, { capture: true, passive: true });
    }
    return () => {
      window.clearTimeout(timer);
      for (const type of ACTIVITY_EVENTS) {
        window.removeEventListener(type, restart, { capture: true });
      }
    };
  }, [timeoutMs]);
}
