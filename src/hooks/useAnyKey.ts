import { useEffect, useEffectEvent } from 'react';

const MODIFIER_KEYS = new Set(['Control', 'Meta', 'Alt', 'Shift', 'CapsLock', 'Tab']);

/**
 * Calls `onKey` for "press any key" screens. Leaves browser shortcuts alone (anything with
 * Ctrl, Cmd or Alt) and Tab, so keyboard users can still move focus.
 */
export function useAnyKey(onKey: () => void): void {
  // The latest callback, without re-subscribing when the caller passes a new one.
  const handle = useEffectEvent(onKey);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent): void {
      if (event.ctrlKey || event.metaKey || event.altKey || MODIFIER_KEYS.has(event.key)) return;
      handle();
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);
}
