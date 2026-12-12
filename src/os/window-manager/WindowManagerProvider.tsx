import { useEffect, useMemo, useReducer, useRef, type ReactElement, type ReactNode } from 'react';
import { useIsMobile } from '@/hooks/useMediaQuery';
import { useAppCatalog } from '../appCatalog';
import type { AppId, Size, WindowManagerState } from '../types';
import {
  WindowManagerActionsContext,
  WindowManagerStateContext,
  type WindowManagerActions,
} from './contexts';
import { aboveTaskbar, fitToScreen } from './geometry';
import { EMPTY_WINDOW_MANAGER_STATE, windowManagerReducer } from './reducer';

function viewportSize(): Size {
  return { width: window.innerWidth, height: window.innerHeight };
}

export interface WindowManagerProviderProps {
  /** Windows open at start (the first screen opens the browser). */
  initialState?: WindowManagerState;
  children: ReactNode;
}

export function WindowManagerProvider({
  initialState = EMPTY_WINDOW_MANAGER_STATE,
  children,
}: WindowManagerProviderProps): ReactElement {
  const [state, dispatch] = useReducer(windowManagerReducer, initialState);
  const { apps } = useAppCatalog();
  const isMobile = useIsMobile();
  // Whatever had focus when each window opened, so closing it can hand focus back.
  const openersRef = useRef(new Map<AppId, HTMLElement>());
  const pendingFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    function handleResize(): void {
      dispatch({ type: 'fitToViewport', viewport: viewportSize() });
    }
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  // Runs after the windows' own effects, so returning focus to the opener wins over the
  // next window grabbing it.
  useEffect(() => {
    const target = pendingFocusRef.current;
    pendingFocusRef.current = null;
    if (target?.isConnected) target.focus();
  }, [state.windows]);

  const actions = useMemo<WindowManagerActions>(
    () => ({
      open: (id) => {
        if (document.activeElement instanceof HTMLElement) {
          openersRef.current.set(id, document.activeElement);
        }
        const app = apps[id];
        const viewport = viewportSize();
        const bounds = fitToScreen(
          app.opensAboveTaskbar ? aboveTaskbar(app.defaultBounds, viewport) : app.defaultBounds,
          viewport,
        );
        dispatch({ type: 'open', id, bounds, isExclusive: isMobile });
      },
      close: (id) => {
        pendingFocusRef.current = openersRef.current.get(id) ?? null;
        openersRef.current.delete(id);
        dispatch({ type: 'close', id });
      },
      focus: (id) => {
        dispatch({ type: 'focus', id, isExclusive: isMobile });
      },
      minimize: (id) => {
        dispatch({ type: 'minimize', id });
      },
      toggleMaximize: (id) => {
        dispatch({ type: 'toggleMaximize', id });
      },
      move: (id, position) => {
        dispatch({ type: 'move', id, position });
      },
      resize: (id, size) => {
        dispatch({ type: 'resize', id, size });
      },
      taskbarClick: (id) => {
        dispatch({ type: 'taskbarClick', id, isExclusive: isMobile });
      },
      showDesktop: () => {
        dispatch({ type: 'showDesktop' });
      },
    }),
    // Re-created only when the phone/desktop layout flips, which is rare.
    [apps, isMobile],
  );

  return (
    <WindowManagerActionsContext value={actions}>
      <WindowManagerStateContext value={state}>{children}</WindowManagerStateContext>
    </WindowManagerActionsContext>
  );
}
