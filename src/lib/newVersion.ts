const RELOADED_KEY = 'omer-os:reloaded-for-new-version';

// Browsers word a failed dynamic import differently; these cover Chrome, Firefox and Safari.
const CHUNK_ERROR_PATTERN =
  /Failed to fetch dynamically imported module|error loading dynamically imported module|Importing a module script failed/i;

/** True for the error a lazy app throws when its file is gone (usually: a newer deploy). */
export function isChunkLoadError(error: unknown): boolean {
  return error instanceof Error && CHUNK_ERROR_PATTERN.test(error.message);
}

/**
 * After a deploy, a tab that was already open asks for app files that no longer exist. Reloading
 * fetches the new version. It happens at most once per tab session, so a file that is really
 * missing shows the error dialog instead of reloading forever. Returns whether it reloads.
 */
export function reloadOnceForNewVersion(): boolean {
  try {
    if (window.sessionStorage.getItem(RELOADED_KEY) === '1') return false;
    window.sessionStorage.setItem(RELOADED_KEY, '1');
  } catch {
    // Private mode without storage: no way to stop a loop, so don't reload at all.
    return false;
  }
  window.location.reload();
  return true;
}
