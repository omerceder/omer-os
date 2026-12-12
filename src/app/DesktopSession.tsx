import { useCallback, useState, type ReactElement } from 'react';
import { APP_CATALOG } from '@/apps/registry';
import { osName } from '@/content/content';
import {
  AppCatalogContext,
  createWindowManagerState,
  Desktop,
  firstScreenBrowserBounds,
  WindowManagerProvider,
  type ShellCommand,
} from '@/os';
import { useIdle } from '@/hooks/useIdle';
import { Screensaver } from '@/screens/Screensaver';

/** The screen saver starts after two minutes with no input. */
const SCREENSAVER_IDLE_MS = 2 * 60_000;

/** The first screen: the browser opens on the homepage, fitted to the viewport. */
function firstScreenState() {
  const viewport = { width: window.innerWidth, height: window.innerHeight };
  return createWindowManagerState([{ id: 'browser', bounds: firstScreenBrowserBounds(viewport) }]);
}

export interface DesktopSessionProps {
  onShutDown: () => void;
}

/** One run of the desktop, from boot to Shut Down, with the screensaver over it when chosen or idle. */
export function DesktopSession({ onShutDown }: DesktopSessionProps): ReactElement {
  const [initialState] = useState(firstScreenState);
  const [isScreensaverOn, setIsScreensaverOn] = useState(false);
  const startScreensaver = useCallback(() => {
    setIsScreensaverOn(true);
  }, []);
  useIdle(startScreensaver, isScreensaverOn ? null : SCREENSAVER_IDLE_MS);

  const handleCommand = useCallback(
    (command: ShellCommand) => {
      if (command === 'shutDown') onShutDown();
      else setIsScreensaverOn(true);
    },
    [onShutDown],
  );

  return (
    <>
      <main aria-label={`${osName} desktop`} className="h-dvh w-full">
        <AppCatalogContext value={APP_CATALOG}>
          <WindowManagerProvider initialState={initialState}>
            <Desktop onCommand={handleCommand} />
          </WindowManagerProvider>
        </AppCatalogContext>
      </main>
      {isScreensaverOn && (
        <Screensaver
          onWake={() => {
            setIsScreensaverOn(false);
          }}
        />
      )}
    </>
  );
}
