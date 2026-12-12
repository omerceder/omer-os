export { AppCatalogContext, type AppCatalog, type QuickLaunchEntry } from './appCatalog';
export { Desktop, type DesktopProps, type StartMenuState } from './components/Desktop';
export { firstScreenBrowserBounds } from './window-manager/geometry';
export { createWindowManagerState, type InitialWindow } from './window-manager/initialState';
export {
  WindowManagerProvider,
  type WindowManagerProviderProps,
} from './window-manager/WindowManagerProvider';
export type * from './types';
