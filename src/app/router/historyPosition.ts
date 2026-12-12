/**
 * Where the visitor is in this site's own history entries, so StarSurfer can grey out Back and
 * Forward like a real browser. The History API hides other sites' entries and
 * whether Forward is possible, so each entry stores its index and we remember the last one.
 */
export interface HistoryPosition {
  /** This entry's index; 0 is the visitor's first page on the site. */
  index: number;
  /** How many of the site's entries exist (after a push, the forward ones are gone). */
  length: number;
}

export const FIRST_POSITION: HistoryPosition = { index: 0, length: 1 };

/** A new entry after the current one; the old forward entries are discarded. */
export function pushPosition({ index }: HistoryPosition): HistoryPosition {
  return { index: index + 1, length: index + 2 };
}

/** The visitor moved to another of the site's entries with Back or Forward. */
export function moveToIndex({ length }: HistoryPosition, index: number): HistoryPosition {
  return { index, length: Math.max(length, index + 1) };
}

export function canGoBack({ index }: HistoryPosition): boolean {
  return index > 0;
}

export function canGoForward({ index, length }: HistoryPosition): boolean {
  return index < length - 1;
}

/** Reads our index from `history.state`, which may be anything another script left there. */
export function readEntryIndex(state: unknown): number | null {
  if (typeof state !== 'object' || state === null || !('omerOsIndex' in state)) return null;
  const { omerOsIndex } = state;
  return typeof omerOsIndex === 'number' && Number.isInteger(omerOsIndex) && omerOsIndex >= 0
    ? omerOsIndex
    : null;
}

export function entryState(index: number): { omerOsIndex: number } {
  return { omerOsIndex: index };
}
