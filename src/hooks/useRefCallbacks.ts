import { useCallback, useState, type RefCallback } from 'react';

/**
 * One stable callback ref per key. A fresh `(element) => …` on every render makes React detach
 * and re-attach the ref each time; these are created once per key and reused. `store` is kept
 * from the first render, so it should only write into refs.
 */
export function useRefCallbacks<Key, Element>(
  store: (key: Key, element: Element | null) => void,
): (key: Key) => RefCallback<Element> {
  const [cache] = useState(() => new Map<Key, RefCallback<Element>>());
  const [initialStore] = useState(() => store);
  return useCallback(
    (key: Key) => {
      const cached = cache.get(key);
      if (cached) return cached;
      const callback: RefCallback<Element> = (element) => {
        initialStore(key, element);
      };
      cache.set(key, callback);
      return callback;
    },
    [cache, initialStore],
  );
}
