export interface Screen {
  /** Baseline file name in approved/. */
  name: string;
  path: string;
  viewport: { width: number; height: number };
  /** Clock time to freeze. Defaults to `CLOCK_TIME`. */
  time?: Date;
}

/** The taskbar clock is frozen so the baselines never change with the time of day. */
export const CLOCK_TIME = new Date('2026-12-10T06:14:00');
const PHONE_CLOCK_TIME = new Date('2026-12-10T06:13:00');

const DESKTOP = { width: 1440, height: 900 };
const PHONE = { width: 390, height: 844 };
const FIXTURES = '/tests/visual/fixtures';

/** Every approved screen. Single apps render on the test-only pages in fixtures/. */
export const SCREENS: readonly Screen[] = [
  { name: 'first-screen', path: '/', viewport: DESKTOP },
  { name: 'phone-browser', path: '/', viewport: PHONE, time: PHONE_CLOCK_TIME },
  { name: 'window-chrome', path: `${FIXTURES}/chrome.html`, viewport: DESKTOP },
  { name: 'tour', path: `${FIXTURES}/desktop-scenes.html?scene=tour`, viewport: DESKTOP },
  {
    name: 'phone-desktop',
    path: `${FIXTURES}/desktop-scenes.html?scene=empty`,
    viewport: PHONE,
    time: PHONE_CLOCK_TIME,
  },
  {
    name: 'phone-start-menu',
    path: `${FIXTURES}/desktop-scenes.html?scene=start`,
    viewport: PHONE,
    time: PHONE_CLOCK_TIME,
  },
  { name: 'homepage', path: `${FIXTURES}/homepage.html`, viewport: { width: 1100, height: 3100 } },
  { name: 'mail', path: `${FIXTURES}/mail.html`, viewport: { width: 820, height: 540 } },
  { name: 'minesweeper', path: `${FIXTURES}/games.html`, viewport: { width: 240, height: 304 } },
  { name: 'paint', path: `${FIXTURES}/games.html?paint`, viewport: { width: 720, height: 520 } },
  { name: 'boot', path: `${FIXTURES}/screens.html?screen=boot`, viewport: DESKTOP },
  { name: 'splash', path: `${FIXTURES}/screens.html?screen=splash`, viewport: DESKTOP },
  { name: 'bsod', path: `${FIXTURES}/screens.html?screen=bsod`, viewport: DESKTOP },
];
