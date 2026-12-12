import { createContext } from 'react';
import type { Point, Size, WindowManagerState, AppId } from '../types';

/** Stable commands for components that change windows but don't need to read them. */
export interface WindowManagerActions {
  open: (id: AppId) => void;
  close: (id: AppId) => void;
  focus: (id: AppId) => void;
  minimize: (id: AppId) => void;
  toggleMaximize: (id: AppId) => void;
  move: (id: AppId, position: Point) => void;
  resize: (id: AppId, size: Size) => void;
  taskbarClick: (id: AppId) => void;
  showDesktop: () => void;
}

// Split so dispatch-only components (icons, Start menu) don't re-render on every window change.
export const WindowManagerStateContext = createContext<WindowManagerState | null>(null);
export const WindowManagerActionsContext = createContext<WindowManagerActions | null>(null);
