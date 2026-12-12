import { render, type RenderResult } from '@testing-library/react';
import type { ReactElement } from 'react';
import { createWindowManagerState, type InitialWindow } from '@/os/window-manager/initialState';
import { WindowManagerProvider } from '@/os/window-manager/WindowManagerProvider';
import { Desktop, type StartMenuState } from '@/os/components/Desktop';
import { RouterProvider } from '@/app/router/RouterProvider';
import { APP_CATALOG } from '@/apps/registry';
import { AppCatalogContext } from '@/os/appCatalog';

/** Renders the whole desktop with these windows already open. */
export function renderDesktop(
  windows: readonly InitialWindow[] = [],
  startMenu?: StartMenuState,
): RenderResult {
  const ui: ReactElement = (
    <RouterProvider>
      <AppCatalogContext value={APP_CATALOG}>
        <WindowManagerProvider initialState={createWindowManagerState(windows)}>
          {startMenu ? <Desktop initialStartMenu={startMenu} /> : <Desktop />}
        </WindowManagerProvider>
      </AppCatalogContext>
    </RouterProvider>
  );
  return render(ui);
}
