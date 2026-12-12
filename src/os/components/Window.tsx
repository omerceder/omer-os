import {
  memo,
  Suspense,
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactElement,
} from 'react';
import { cn } from '@/lib/cn';
import type { AppDefinition, WindowState } from '../types';
import { useWindowDrag } from '../window-manager/useWindowDrag';
import { useWindowManagerActions } from '../window-manager/useWindowManager';
import { WindowTitleContext } from '../window-manager/windowTitle';
import { ResizeGrip } from './ResizeGrip';
import { TitleBar } from './TitleBar';
import { WindowErrorBoundary } from './WindowErrorBoundary';
import { SkipLink } from './SkipLink';

/** How far below the top of a phone screen a window that keeps its size sits. */
const PHONE_WINDOW_TOP = 24;

export interface WindowProps {
  appWindow: WindowState;
  app: AppDefinition;
  isFocused: boolean;
  /** Phone layout: full screen above the taskbar, no drag, resize or maximise. */
  isMobile: boolean;
}

/**
 * The one window frame every app uses. Memoised: the reducer
 * keeps untouched windows referentially equal, so dragging one window re-renders only that one.
 */
export const Window = memo(function Window({
  appWindow,
  app,
  isFocused,
  isMobile,
}: WindowProps): ReactElement {
  const { id, isMinimized, isMaximized } = appWindow;
  const actions = useWindowManagerActions();
  const titleId = useId();
  const sectionRef = useRef<HTMLElement>(null);
  // On a phone every window fills the screen, except small fixed ones, which sit centred.
  const isPhoneWindow = isMobile && app.keepsSizeOnPhone === true;
  const isFullScreen = (isMobile && !isPhoneWindow) || isMaximized;
  const isMovable = !isFullScreen && !isMobile;
  const canMaximize = app.canMaximize && !isMobile;
  const moveHandlers = useWindowDrag(appWindow, 'move', isMovable);
  const resizeHandlers = useWindowDrag(appWindow, 'resize', isMovable);
  const isActive = isFocused && !isMinimized;
  const [contentTitle, setContentTitle] = useState<string | null>(null);

  // Opening, restoring or raising a window moves keyboard focus into it.
  useEffect(() => {
    const section = sectionRef.current;
    if (!isActive || !section || section.contains(document.activeElement)) return;
    section.focus();
  }, [isActive]);

  function handleKeyDown(event: KeyboardEvent<HTMLElement>): void {
    if (event.key === 'Escape' && app.kind === 'dialog') {
      event.stopPropagation();
      actions.close(id);
    }
  }

  const Content = app.component;
  return (
    // Pressing anywhere in a window raises it, and Escape closes dialogs: window-manager
    // behaviour on the frame itself, with every control inside still a native element.
    // eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions
    <section
      ref={sectionRef}
      role="dialog"
      aria-modal="false"
      aria-labelledby={titleId}
      tabIndex={-1}
      onPointerDown={() => {
        actions.focus(id);
      }}
      onKeyDown={handleKeyDown}
      hidden={isMinimized}
      className={cn(
        // A plain `flex` would override the hidden attribute's display:none.
        'absolute box-border flex-col overflow-clip bg-face p-3 bevel-window outline-none [&:not([hidden])]:flex',
        isFullScreen && (isMobile ? 'inset-x-0 top-0 bottom-52' : 'inset-x-0 top-0 bottom-40'),
      )}
      style={
        isFullScreen
          ? { zIndex: appWindow.zIndex }
          : {
              left: isPhoneWindow ? `calc(50% - ${String(appWindow.width / 2)}px)` : appWindow.x,
              top: isPhoneWindow ? PHONE_WINDOW_TOP : appWindow.y,
              width: appWindow.width,
              height: appWindow.height,
              zIndex: appWindow.zIndex,
            }
      }
    >
      {app.skipTargetId && <SkipLink targetId={app.skipTargetId} />}
      <TitleBar
        titleId={titleId}
        title={contentTitle ?? app.title}
        icon={app.icon}
        isActive={isActive}
        isMovable={isMovable}
        canMinimize={app.kind === 'window'}
        canMaximize={canMaximize}
        dragHandlers={moveHandlers}
        onMinimize={() => {
          actions.minimize(id);
        }}
        onToggleMaximize={() => {
          actions.toggleMaximize(id);
        }}
        onClose={() => {
          actions.close(id);
        }}
      />
      <WindowErrorBoundary appTitle={app.title}>
        <Suspense fallback={<p className="m-8">Loading…</p>}>
          <WindowTitleContext value={setContentTitle}>
            <Content />
          </WindowTitleContext>
        </Suspense>
      </WindowErrorBoundary>
      {app.canResize && isMovable && <ResizeGrip dragHandlers={resizeHandlers} />}
    </section>
  );
});
