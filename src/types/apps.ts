/**
 * Every app that can open a window. One window per app, so the id doubles as the window id.
 * Global because both the OS (window manager) and the app registry are keyed by it.
 */
export type AppId =
  | 'browser'
  | 'mail'
  | 'myComputer'
  | 'about'
  | 'resume'
  | 'recycleBin'
  | 'run'
  | 'minesweeper'
  | 'paint';
