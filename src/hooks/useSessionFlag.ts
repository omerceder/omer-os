import { useCallback, useState } from 'react';

function readFlag(key: string): boolean {
  try {
    return window.sessionStorage.getItem(key) === '1';
  } catch {
    // Storage can throw in private mode or when blocked; behave as if never set.
    return false;
  }
}

function writeFlag(key: string): void {
  try {
    window.sessionStorage.setItem(key, '1');
  } catch {
    // Not persisting only means the boot plays again on reload.
  }
}

/** A boolean remembered for this browser tab's session (e.g. "the boot already played"). */
export function useSessionFlag(key: string): [isSet: boolean, set: () => void] {
  const [isSet, setIsSet] = useState(() => readFlag(key));
  const set = useCallback(() => {
    writeFlag(key);
    setIsSet(true);
  }, [key]);
  return [isSet, set];
}
