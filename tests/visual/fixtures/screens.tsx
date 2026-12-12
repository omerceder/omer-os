/**
 * Test-only page for the visual tests: one full-screen screen, chosen with `?screen=`, with its
 * timers stopped. Callbacks are no-ops so the screen stays put.
 */
import { StrictMode, type ReactElement } from 'react';
import { createRoot } from 'react-dom/client';
import '@/theme/fonts';
import './fixtures.css';
import { Boot } from '@/screens/Boot';
import { Bsod } from '@/screens/Bsod';
import { Screensaver } from '@/screens/Screensaver';
import { Splash } from '@/screens/Splash';

function stay(): void {
  // The fixture freezes on one screen.
}

const SCREENS = {
  boot: <Boot onDone={stay} />,
  splash: <Splash onDone={stay} />,
  bsod: <Bsod onContinue={stay} />,
  screensaver: <Screensaver onWake={stay} />,
} as const satisfies Record<string, ReactElement>;

function isScreen(value: string | null): value is keyof typeof SCREENS {
  return value !== null && value in SCREENS;
}

function Fixture(): ReactElement {
  const requested = new URLSearchParams(window.location.search).get('screen');
  return SCREENS[isScreen(requested) ? requested : 'boot'];
}

const root = document.getElementById('root');
if (!root) throw new Error('Missing #root');
createRoot(root).render(
  <StrictMode>
    <Fixture />
  </StrictMode>,
);
