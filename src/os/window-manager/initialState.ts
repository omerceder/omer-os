import type { AppId, Bounds, WindowManagerState, WindowState } from '../types';
import { EMPTY_WINDOW_MANAGER_STATE } from './reducer';

export interface InitialWindow {
  id: AppId;
  bounds: Bounds;
  isMinimized?: boolean;
}

/**
 * A starting desktop with these windows open, stacked in list order (last on top), like the
 * design's opening scenes. Focus goes to `focusedId`, or the top visible window.
 */
export function createWindowManagerState(
  initialWindows: readonly InitialWindow[],
  focusedId?: AppId,
): WindowManagerState {
  const windows = initialWindows.map(({ id, bounds, isMinimized = false }, index): WindowState => ({
    id,
    ...bounds,
    zIndex: EMPTY_WINDOW_MANAGER_STATE.topZIndex + index + 1,
    isMinimized,
    isMaximized: false,
  }));
  const topVisible = windows.filter((appWindow) => !appWindow.isMinimized).at(-1);
  return {
    windows,
    focusedId: focusedId ?? topVisible?.id ?? null,
    topZIndex: EMPTY_WINDOW_MANAGER_STATE.topZIndex + windows.length,
  };
}
