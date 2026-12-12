import type { ComponentType } from 'react';
import type { AppId } from '@/types/apps';
import type { IconKind } from '@/ui';

export type { AppId };

export interface Point {
  x: number;
  y: number;
}

export interface Size {
  width: number;
  height: number;
}

export type Bounds = Point & Size;

/** One open window. Bounds are kept while maximised, so un-maximising restores them. */
export interface WindowState extends Bounds {
  id: AppId;
  zIndex: number;
  isMinimized: boolean;
  isMaximized: boolean;
}

export interface WindowManagerState {
  /** In opening order: the taskbar lists them this way. */
  windows: readonly WindowState[];
  focusedId: AppId | null;
  /** Highest z-index handed out so far; the next focused window gets one more. */
  topZIndex: number;
}

export type WindowManagerAction =
  | { type: 'open'; id: AppId; bounds: Bounds; isExclusive: boolean }
  | { type: 'close'; id: AppId }
  | { type: 'focus'; id: AppId; isExclusive: boolean }
  | { type: 'minimize'; id: AppId }
  | { type: 'toggleMaximize'; id: AppId }
  | { type: 'move'; id: AppId; position: Point }
  | { type: 'resize'; id: AppId; size: Size }
  | { type: 'taskbarClick'; id: AppId; isExclusive: boolean }
  | { type: 'showDesktop' }
  | { type: 'fitToViewport'; viewport: Size };

export type AppWindowKind = 'window' | 'dialog';

/** How an app plugs into the OS. */
export interface AppDefinition {
  id: AppId;
  /** Title-bar text. */
  title: string;
  /** Taskbar button text. */
  shortTitle: string;
  icon: IconKind;
  /** Where the window opens on a 1440×900 desktop. */
  defaultBounds: Bounds;
  canResize: boolean;
  canMaximize: boolean;
  /** Id of the page heading a "Skip to content" link at the top of the window focuses. */
  skipTargetId?: string;
  /** Start-menu dialogs (Run) open just above the taskbar instead of at `defaultBounds.y`. */
  opensAboveTaskbar?: boolean;
  /** Small fixed-size windows (Minesweeper) stay a window on phones instead of filling the screen. */
  keepsSizeOnPhone?: boolean;
  /** Dialogs have no minimise button and close on Escape. */
  kind: AppWindowKind;
  /** The window's content; a `lazy()` component for everything but the first screen's browser. */
  component: ComponentType;
}

/** Start-menu commands that leave the desktop; the app shell handles them (boot flow, screensaver). */
export type ShellCommand = 'shutDown' | 'screenSaver';

/** What a desktop icon or Start-menu item does when chosen. */
export type ShellAction =
  | { kind: 'open'; app: AppId }
  | { kind: 'link'; href: string }
  | { kind: 'command'; command: ShellCommand };

export interface DesktopIconDefinition {
  id: string;
  label: string;
  icon: IconKind;
  /** Links get the shortcut-arrow badge and open in a new tab. */
  action: Extract<ShellAction, { kind: 'open' | 'link' }>;
}

export interface StartMenuItem {
  kind: 'item';
  id: string;
  label: string;
  icon: IconKind;
  action: ShellAction;
}

export interface StartMenuHeading {
  kind: 'heading';
  id: string;
  label: string;
}

export interface StartMenuSeparator {
  kind: 'separator';
  id: string;
}

export interface StartSubmenu {
  kind: 'submenu';
  id: string;
  label: string;
  icon: IconKind;
  entries: readonly (StartMenuItem | StartMenuHeading)[];
}

export type StartMenuEntry = StartMenuItem | StartSubmenu | StartMenuSeparator;
