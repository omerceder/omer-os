import { createContext, use } from 'react';
import type { IconKind } from '@/ui';
import type { AppDefinition, AppId, DesktopIconDefinition, StartMenuEntry } from './types';

/** A quick-launch button next to Start. */
export interface QuickLaunchEntry {
  app: AppId;
  icon: IconKind;
}

/**
 * Everything the OS needs to know about the apps, handed in by whoever renders the desktop.
 * The OS never imports the apps: it only reads this, so it can run any set of them.
 */
export interface AppCatalog {
  apps: Readonly<Record<AppId, AppDefinition>>;
  desktopIcons: readonly DesktopIconDefinition[];
  startMenu: readonly StartMenuEntry[];
  quickLaunch: readonly QuickLaunchEntry[];
}

export const AppCatalogContext = createContext<AppCatalog | null>(null);

/** The apps the desktop was given. Throws outside an `AppCatalogContext`, a wiring mistake. */
export function useAppCatalog(): AppCatalog {
  const catalog = use(AppCatalogContext);
  if (!catalog) throw new Error('useAppCatalog needs an AppCatalogContext above it.');
  return catalog;
}
