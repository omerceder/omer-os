import { useEffect, useRef, type PointerEvent } from 'react';
import type { WindowState } from '../types';
import { clampPosition, clampSize } from './geometry';
import { useWindowManagerActions } from './useWindowManager';

export type DragMode = 'move' | 'resize';

interface DragOrigin {
  pointerX: number;
  pointerY: number;
  window: WindowState;
}

export interface WindowDragHandlers {
  onPointerDown: (event: PointerEvent<HTMLElement>) => void;
  onPointerMove: (event: PointerEvent<HTMLElement>) => void;
  onPointerUp: (event: PointerEvent<HTMLElement>) => void;
  onPointerCancel: (event: PointerEvent<HTMLElement>) => void;
}

/**
 * Drags a window by its title bar (`move`) or resize grip (`resize`) with pointer capture.
 * Updates go out at most once per animation frame, and only the dragged window's state object
 * changes. The Desktop and Taskbar still re-render each frame (they read the window list), but
 * the other windows, the desktop icons and the task buttons are memoised and skip.
 */
export function useWindowDrag(
  appWindow: WindowState,
  mode: DragMode,
  isEnabled: boolean,
): WindowDragHandlers {
  const { move, resize } = useWindowManagerActions();
  const originRef = useRef<DragOrigin | null>(null);
  const frameRef = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
    },
    [],
  );

  function apply(clientX: number, clientY: number): void {
    const origin = originRef.current;
    if (!origin) return;
    const dx = clientX - origin.pointerX;
    const dy = clientY - origin.pointerY;
    const start = origin.window;
    if (mode === 'move') {
      const viewport = { width: window.innerWidth, height: window.innerHeight };
      move(start.id, clampPosition({ x: start.x + dx, y: start.y + dy }, start, viewport));
    } else {
      resize(start.id, clampSize({ width: start.width + dx, height: start.height + dy }));
    }
  }

  function end(event: PointerEvent<HTMLElement>): void {
    if (!originRef.current) return;
    if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
    frameRef.current = null;
    apply(event.clientX, event.clientY);
    originRef.current = null;
  }

  return {
    onPointerDown: (event) => {
      if (!isEnabled || event.button !== 0) return;
      // Title-bar buttons handle their own clicks.
      if (event.target instanceof Element && event.target.closest('button')) return;
      event.preventDefault();
      event.currentTarget.setPointerCapture(event.pointerId);
      originRef.current = { pointerX: event.clientX, pointerY: event.clientY, window: appWindow };
    },
    onPointerMove: (event) => {
      if (!originRef.current) return;
      const { clientX, clientY } = event;
      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
      frameRef.current = requestAnimationFrame(() => {
        frameRef.current = null;
        apply(clientX, clientY);
      });
    },
    onPointerUp: end,
    onPointerCancel: end,
  };
}
