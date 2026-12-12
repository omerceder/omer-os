import type { AppId, WindowManagerAction, WindowManagerState, WindowState } from '../types';
import { clampPosition, fitToScreen } from './geometry';

/** Windows stack from just above this z-index. */
const BASE_Z_INDEX = 10;
/**
 * Every raise takes the next z-index. Past this ceiling the windows are renumbered in their
 * stacking order, so they never climb over the taskbar, Start menu or screen saver (9000+).
 */
export const Z_INDEX_CEILING = 1000;

export const EMPTY_WINDOW_MANAGER_STATE: WindowManagerState = {
  windows: [],
  focusedId: null,
  topZIndex: BASE_Z_INDEX,
};

/** Renumbers the windows from the bottom of the stack up once the next z-index would pass the ceiling. */
function withRoomOnTop(state: WindowManagerState): WindowManagerState {
  if (state.topZIndex < Z_INDEX_CEILING) return state;
  const order = [...state.windows].sort((a, b) => a.zIndex - b.zIndex).map(({ id }) => id);
  const windows = state.windows.map((appWindow) => ({
    ...appWindow,
    zIndex: BASE_Z_INDEX + 1 + order.indexOf(appWindow.id),
  }));
  return { ...state, windows, topZIndex: BASE_Z_INDEX + windows.length };
}

/** The visible window with the highest z-index: who gets focus when the focused one goes away. */
export function topVisibleWindowId(windows: readonly WindowState[]): AppId | null {
  let top: WindowState | null = null;
  for (const appWindow of windows) {
    if (!appWindow.isMinimized && (!top || appWindow.zIndex > top.zIndex)) top = appWindow;
  }
  return top ? top.id : null;
}

/** Changes one window and keeps every other window object as it was (memoised windows skip rendering). */
function updateWindow(
  windows: readonly WindowState[],
  id: AppId,
  change: (appWindow: WindowState) => WindowState,
): readonly WindowState[] {
  return windows.map((appWindow) => (appWindow.id === id ? change(appWindow) : appWindow));
}

/** Raises a window to the top, restores it, and (on phones) minimises all the others. */
function bringToFront(
  current: WindowManagerState,
  id: AppId,
  isExclusive: boolean,
): WindowManagerState {
  const state = withRoomOnTop(current);
  const zIndex = state.topZIndex + 1;
  return {
    windows: state.windows.map((appWindow) => {
      if (appWindow.id === id) return { ...appWindow, zIndex, isMinimized: false };
      if (isExclusive && !appWindow.isMinimized) return { ...appWindow, isMinimized: true };
      return appWindow;
    }),
    focusedId: id,
    topZIndex: zIndex,
  };
}

function minimize(state: WindowManagerState, id: AppId): WindowManagerState {
  const windows = updateWindow(state.windows, id, (appWindow) => ({
    ...appWindow,
    isMinimized: true,
  }));
  return { ...state, windows, focusedId: topVisibleWindowId(windows) };
}

/**
 * The window manager: open, close, focus, minimise, maximise, taskbar clicks and moves.
 * Positions arrive already clamped (see geometry.ts).
 */
export function windowManagerReducer(
  state: WindowManagerState,
  action: WindowManagerAction,
): WindowManagerState {
  switch (action.type) {
    case 'open': {
      if (state.windows.some((appWindow) => appWindow.id === action.id)) {
        return bringToFront(state, action.id, action.isExclusive);
      }
      const roomy = withRoomOnTop(state);
      const zIndex = roomy.topZIndex + 1;
      const opened: WindowState = {
        id: action.id,
        ...action.bounds,
        zIndex,
        isMinimized: false,
        isMaximized: false,
      };
      const others = action.isExclusive
        ? roomy.windows.map((appWindow) =>
            appWindow.isMinimized ? appWindow : { ...appWindow, isMinimized: true },
          )
        : roomy.windows;
      return { windows: [...others, opened], focusedId: action.id, topZIndex: zIndex };
    }

    case 'close': {
      const windows = state.windows.filter((appWindow) => appWindow.id !== action.id);
      if (windows.length === state.windows.length) return state;
      const focusedId =
        state.focusedId === action.id ? topVisibleWindowId(windows) : state.focusedId;
      return { ...state, windows, focusedId };
    }

    case 'focus': {
      const isAlreadyOnTop =
        state.focusedId === action.id && topVisibleWindowId(state.windows) === action.id;
      if (isAlreadyOnTop || !state.windows.some((appWindow) => appWindow.id === action.id))
        return state;
      return bringToFront(state, action.id, action.isExclusive);
    }

    case 'minimize':
      return minimize(state, action.id);

    case 'toggleMaximize':
      return {
        ...state,
        windows: updateWindow(state.windows, action.id, (appWindow) => ({
          ...appWindow,
          isMaximized: !appWindow.isMaximized,
        })),
      };

    case 'move':
      return {
        ...state,
        windows: updateWindow(state.windows, action.id, (appWindow) => ({
          ...appWindow,
          ...action.position,
        })),
      };

    case 'resize':
      return {
        ...state,
        windows: updateWindow(state.windows, action.id, (appWindow) => ({
          ...appWindow,
          ...action.size,
        })),
      };

    case 'taskbarClick': {
      const target = state.windows.find((appWindow) => appWindow.id === action.id);
      if (!target) return state;
      if (target.isMinimized) return bringToFront(state, action.id, action.isExclusive);
      if (state.focusedId === action.id) return minimize(state, action.id);
      return bringToFront(state, action.id, action.isExclusive);
    }

    case 'showDesktop':
      return {
        ...state,
        windows: state.windows.map((appWindow) =>
          appWindow.isMinimized ? appWindow : { ...appWindow, isMinimized: true },
        ),
        focusedId: null,
      };

    case 'fitToViewport':
      return {
        ...state,
        windows: state.windows.map((appWindow) => {
          const size = fitToScreen(appWindow, action.viewport);
          const position = clampPosition(appWindow, size, action.viewport);
          const isUnchanged =
            position.x === appWindow.x &&
            position.y === appWindow.y &&
            size.width === appWindow.width &&
            size.height === appWindow.height;
          return isUnchanged
            ? appWindow
            : { ...appWindow, ...position, width: size.width, height: size.height };
        }),
      };
  }
}
