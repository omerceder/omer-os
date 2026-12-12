/**
 * jsdom has no `matchMedia`. This fake understands the only query shape the app uses,
 * `(max-width: Npx)`, evaluated against `window.innerWidth`, and fires `change` when a test
 * resizes the window with `setViewportWidth`.
 */
type ChangeListener = (event: MediaQueryListEvent) => void;

const listeners = new Map<string, Set<ChangeListener>>();

function matches(query: string): boolean {
  const maxWidth = /\(max-width:\s*(\d+)px\)/.exec(query)?.[1];
  return maxWidth !== undefined && window.innerWidth <= Number(maxWidth);
}

function fakeMatchMedia(query: string): MediaQueryList {
  const queryListeners = listeners.get(query) ?? new Set<ChangeListener>();
  listeners.set(query, queryListeners);
  return {
    media: query,
    matches: matches(query),
    onchange: null,
    addEventListener: (_type: string, listener: ChangeListener) => {
      queryListeners.add(listener);
    },
    removeEventListener: (_type: string, listener: ChangeListener) => {
      queryListeners.delete(listener);
    },
    addListener: (listener: ChangeListener) => {
      queryListeners.add(listener);
    },
    removeListener: (listener: ChangeListener) => {
      queryListeners.delete(listener);
    },
    dispatchEvent: () => true,
  } satisfies Record<keyof MediaQueryList, unknown> as MediaQueryList;
}

export function installFakeMatchMedia(): void {
  window.matchMedia = fakeMatchMedia;
}

/** Resizes the jsdom window and notifies media-query and resize listeners. */
export function setViewportWidth(width: number): void {
  window.innerWidth = width;
  for (const [query, queryListeners] of listeners) {
    const event = { matches: matches(query), media: query } as MediaQueryListEvent;
    for (const listener of queryListeners) listener(event);
  }
  window.dispatchEvent(new Event('resize'));
}
