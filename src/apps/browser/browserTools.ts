import type { IconKind } from '@/ui';

export type BrowserToolId = 'back' | 'forward' | 'reload' | 'home' | 'search' | 'print' | 'stop';

export interface BrowserTool {
  id: BrowserToolId;
  icon: IconKind;
  label: string;
  /** Hidden on phones. */
  isDesktopOnly: boolean;
}

/** StarSurfer's toolbar, in order. */
export const BROWSER_TOOLS: readonly BrowserTool[] = [
  { id: 'back', icon: 'back', label: 'Back', isDesktopOnly: false },
  { id: 'forward', icon: 'forward', label: 'Forward', isDesktopOnly: false },
  { id: 'reload', icon: 'reload', label: 'Reload', isDesktopOnly: false },
  { id: 'home', icon: 'home', label: 'Home', isDesktopOnly: false },
  { id: 'search', icon: 'search', label: 'Search', isDesktopOnly: true },
  { id: 'print', icon: 'print', label: 'Print', isDesktopOnly: true },
  { id: 'stop', icon: 'stop', label: 'Stop', isDesktopOnly: true },
];
