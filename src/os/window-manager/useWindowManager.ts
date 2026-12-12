import { use } from 'react';
import type { WindowManagerState } from '../types';
import {
  WindowManagerActionsContext,
  WindowManagerStateContext,
  type WindowManagerActions,
} from './contexts';

/** Open windows and which one has focus. Re-renders whenever any window changes. */
export function useWindowManagerState(): WindowManagerState {
  const state = use(WindowManagerStateContext);
  if (!state) throw new Error('useWindowManagerState must be used inside <WindowManagerProvider>');
  return state;
}

/** Window commands. Stable for the app's lifetime, so using it never causes a re-render. */
export function useWindowManagerActions(): WindowManagerActions {
  const actions = use(WindowManagerActionsContext);
  if (!actions) {
    throw new Error('useWindowManagerActions must be used inside <WindowManagerProvider>');
  }
  return actions;
}
