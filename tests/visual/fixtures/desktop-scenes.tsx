/**
 * Test-only page for the visual tests: desktop scenes other than the first screen, chosen
 * with `?scene=`: `tour` (several windows and the Start menu), `empty` and `start`.
 */
import { StrictMode, type ReactElement } from 'react';
import { createRoot } from 'react-dom/client';
import '@/theme/fonts';
import './fixtures.css';
import { APP_CATALOG, APPS } from '@/apps/registry';
import { RouterProvider } from '@/app/router/RouterProvider';
import {
  AppCatalogContext,
  createWindowManagerState,
  Desktop,
  WindowManagerProvider,
  type AppId,
  type StartMenuState,
  type WindowManagerState,
} from '@/os';

type Scene = 'tour' | 'empty' | 'start';

function at(id: AppId, x: number, y: number, isMinimized = false) {
  const { width, height } = APPS[id].defaultBounds;
  return { id, bounds: { x, y, width, height }, isMinimized };
}

const SCENES: Readonly<Record<Scene, { windows: WindowManagerState; startMenu: StartMenuState }>> =
  {
    tour: {
      windows: createWindowManagerState(
        [
          at('browser', 190, 18, true),
          at('paint', 300, 70, true),
          at('myComputer', 130, 20),
          at('mail', 600, 278),
          at('minesweeper', 1160, 24),
          at('about', 430, 180),
        ],
        'about',
      ),
      startMenu: { isOpen: true, submenuId: 'programs' },
    },
    empty: {
      windows: createWindowManagerState([]),
      startMenu: { isOpen: false, submenuId: null },
    },
    start: {
      windows: createWindowManagerState([]),
      startMenu: { isOpen: true, submenuId: null },
    },
  };

function isScene(value: string | null): value is Scene {
  return value === 'tour' || value === 'empty' || value === 'start';
}

function Fixture(): ReactElement {
  const requested = new URLSearchParams(window.location.search).get('scene');
  const scene = SCENES[isScene(requested) ? requested : 'empty'];
  return (
    <main className="h-dvh w-full">
      <RouterProvider>
        <AppCatalogContext value={APP_CATALOG}>
          <WindowManagerProvider initialState={scene.windows}>
            <Desktop initialStartMenu={scene.startMenu} />
          </WindowManagerProvider>
        </AppCatalogContext>
      </RouterProvider>
    </main>
  );
}

const root = document.getElementById('root');
if (!root) throw new Error('Missing #root');
createRoot(root).render(
  <StrictMode>
    <Fixture />
  </StrictMode>,
);
