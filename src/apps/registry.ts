/**
 * The apps and how they appear in the OS: windows, desktop icons, Start menu and quick launch.
 * The app shell hands `APP_CATALOG` to the OS; the OS itself never imports this file.
 */
import { lazy, type ComponentType, type LazyExoticComponent } from 'react';
import { MAIN_CONTENT_ID } from '@/lib/skipTarget';
import { homepage, osBrand, osName, profile } from '@/content/content';
import { BrowserApp } from './browser/BrowserApp';
import type { AppCatalog } from '@/os/appCatalog';
import type {
  AppDefinition,
  AppId,
  DesktopIconDefinition,
  StartMenuEntry,
  StartMenuItem,
} from '@/os/types';

/** `React.lazy` for a module with a named export. */
function lazyApp(load: () => Promise<ComponentType>): LazyExoticComponent<ComponentType> {
  return lazy(async () => ({ default: await load() }));
}

// The browser opens on the first screen, so it ships in the main bundle. Every
// other app is its own lazy chunk, loaded the first time its window opens.
const MailApp = lazyApp(async () => (await import('./mail/MailApp')).MailApp);
const MyComputerApp = lazyApp(
  async () => (await import('./my-computer/MyComputerApp')).MyComputerApp,
);
const AboutApp = lazyApp(async () => (await import('./about/AboutApp')).AboutApp);
const RecycleBinApp = lazyApp(
  async () => (await import('./recycle-bin/RecycleBinApp')).RecycleBinApp,
);
const ResumeApp = lazyApp(async () => (await import('./resume/ResumeApp')).ResumeApp);
const RunApp = lazyApp(async () => (await import('./run/RunApp')).RunApp);
const MinesweeperApp = lazyApp(
  async () => (await import('./minesweeper/MinesweeperApp')).MinesweeperApp,
);
const PaintApp = lazyApp(async () => (await import('./paint/PaintApp')).PaintApp);

export const APPS: Readonly<Record<AppId, AppDefinition>> = {
  browser: {
    id: 'browser',
    title: `${homepage.pageTitle} — ${osBrand.browserName}`,
    shortTitle: osBrand.browserShortName,
    icon: 'star',
    defaultBounds: { x: 190, y: 18, width: 1120, height: 790 },
    canResize: true,
    canMaximize: true,
    kind: 'window',
    skipTargetId: MAIN_CONTENT_ID,
    component: BrowserApp,
  },
  mail: {
    id: 'mail',
    title: `New Message — ${osBrand.mailName}`,
    shortTitle: osBrand.mailName,
    icon: 'mail',
    defaultBounds: { x: 260, y: 90, width: 826, height: 574 },
    canResize: false,
    canMaximize: false,
    kind: 'window',
    component: MailApp,
  },
  myComputer: {
    id: 'myComputer',
    title: 'My Computer',
    shortTitle: 'My Computer',
    icon: 'pc',
    defaultBounds: { x: 180, y: 60, width: 580, height: 400 },
    canResize: true,
    canMaximize: true,
    kind: 'window',
    component: MyComputerApp,
  },
  about: {
    id: 'about',
    title: `About ${osName}`,
    shortTitle: `About ${osName}`,
    icon: 'info',
    defaultBounds: { x: 500, y: 140, width: 440, height: 520 },
    canResize: false,
    canMaximize: false,
    kind: 'dialog',
    component: AboutApp,
  },
  minesweeper: {
    id: 'minesweeper',
    title: 'Minesweeper',
    shortTitle: 'Minesweeper',
    icon: 'mine',
    defaultBounds: { x: 640, y: 120, width: 246, height: 336 },
    canResize: false,
    canMaximize: false,
    keepsSizeOnPhone: true,
    kind: 'window',
    component: MinesweeperApp,
  },
  paint: {
    id: 'paint',
    title: 'untitled — Pixel Paint',
    shortTitle: 'Pixel Paint',
    icon: 'paint',
    defaultBounds: { x: 300, y: 70, width: 726, height: 554 },
    canResize: false,
    canMaximize: false,
    kind: 'window',
    component: PaintApp,
  },
  recycleBin: {
    id: 'recycleBin',
    title: 'Recycle Bin',
    shortTitle: 'Recycle Bin',
    icon: 'trash',
    defaultBounds: { x: 380, y: 200, width: 600, height: 320 },
    canResize: true,
    canMaximize: true,
    kind: 'window',
    component: RecycleBinApp,
  },
  resume: {
    id: 'resume',
    title: 'Resume.pdf — Document Viewer',
    shortTitle: 'Resume.pdf',
    icon: 'doc',
    defaultBounds: { x: 420, y: 24, width: 600, height: 760 },
    canResize: true,
    canMaximize: true,
    kind: 'window',
    component: ResumeApp,
  },
  run: {
    id: 'run',
    title: 'Run',
    shortTitle: 'Run',
    icon: 'run',
    // y is replaced on opening: the Run dialog sits just above the taskbar.
    defaultBounds: { x: 8, y: 600, width: 420, height: 196 },
    canResize: false,
    canMaximize: false,
    opensAboveTaskbar: true,
    kind: 'dialog',
    component: RunApp,
  },
};

export const DESKTOP_ICONS: readonly DesktopIconDefinition[] = [
  {
    id: 'myComputer',
    label: 'My Computer',
    icon: 'pc',
    action: { kind: 'open', app: 'myComputer' },
  },
  {
    id: 'browser',
    label: osBrand.browserShortName,
    icon: 'star',
    action: { kind: 'open', app: 'browser' },
  },
  { id: 'mail', label: osBrand.mailName, icon: 'mail', action: { kind: 'open', app: 'mail' } },
  { id: 'resume', label: 'Resume.pdf', icon: 'doc', action: { kind: 'open', app: 'resume' } },
  {
    id: 'github',
    label: 'GitHub',
    icon: 'terminal',
    action: { kind: 'link', href: profile.githubUrl },
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    icon: 'idcard',
    action: { kind: 'link', href: profile.linkedinUrl },
  },
  {
    id: 'recycleBin',
    label: 'Recycle Bin',
    icon: 'trash',
    action: { kind: 'open', app: 'recycleBin' },
  },
];

function openItem(id: string, app: AppId, label: string): StartMenuItem {
  return { kind: 'item', id, label, icon: APPS[app].icon, action: { kind: 'open', app } };
}

export const START_MENU: readonly StartMenuEntry[] = [
  openItem('browser', 'browser', osBrand.browserName),
  openItem('mail', 'mail', osBrand.mailName),
  { kind: 'separator', id: 'separator-top' },
  {
    kind: 'submenu',
    id: 'programs',
    label: 'Programs',
    icon: 'programs',
    entries: [
      { kind: 'heading', id: 'internet', label: 'Internet' },
      openItem('programs-browser', 'browser', osBrand.browserName),
      openItem('programs-mail', 'mail', osBrand.mailName),
      { kind: 'heading', id: 'accessories', label: 'Accessories' },
      openItem('programs-paint', 'paint', 'Pixel Paint'),
      { kind: 'heading', id: 'games', label: 'Games' },
      openItem('programs-minesweeper', 'minesweeper', 'Minesweeper'),
    ],
  },
  {
    kind: 'submenu',
    id: 'documents',
    label: 'Documents',
    icon: 'folder',
    entries: [
      openItem('documents-resume', 'resume', 'Resume.pdf'),
      openItem('documents-recycle-bin', 'recycleBin', 'Recycle Bin'),
    ],
  },
  {
    kind: 'submenu',
    id: 'settings',
    label: 'Settings',
    icon: 'settings',
    entries: [
      {
        kind: 'item',
        id: 'settings-screen-saver',
        label: 'Screen Saver',
        icon: 'screensaver',
        action: { kind: 'command', command: 'screenSaver' },
      },
      openItem('settings-my-computer', 'myComputer', 'My Computer'),
    ],
  },
  openItem('about', 'about', `About ${osName}`),
  openItem('run', 'run', 'Run…'),
  { kind: 'separator', id: 'separator-bottom' },
  {
    kind: 'item',
    id: 'shut-down',
    label: 'Shut Down…',
    icon: 'power',
    action: { kind: 'command', command: 'shutDown' },
  },
];

/** The apps, desktop icons, Start menu and quick launch, as the OS receives them. */
export const APP_CATALOG: AppCatalog = {
  apps: APPS,
  desktopIcons: DESKTOP_ICONS,
  startMenu: START_MENU,
  quickLaunch: [
    { app: 'browser', icon: 'star' },
    { app: 'mail', icon: 'mail' },
  ],
};
