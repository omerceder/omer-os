import type { Bounds, Point, Size } from '../types';

/** Taskbar heights. */
export const TASKBAR_HEIGHT = { desktop: 40, mobile: 52 } as const;

export const MIN_WINDOW_SIZE: Size = { width: 300, height: 200 };

/** How much of a dragged window must stay on screen horizontally. */
const VISIBLE_MARGIN = 80;
/** A dragged window's top may come no closer than this to the bottom of the viewport. */
const BOTTOM_MARGIN = 70;

/** Keeps a dragged window reachable: 80px on screen sideways, title bar never above the top. */
export function clampPosition(position: Point, size: Size, viewport: Size): Point {
  return {
    x: Math.min(Math.max(position.x, VISIBLE_MARGIN - size.width), viewport.width - VISIBLE_MARGIN),
    y: Math.min(Math.max(position.y, 0), viewport.height - BOTTOM_MARGIN),
  };
}

export function clampSize(size: Size): Size {
  return {
    width: Math.max(MIN_WINDOW_SIZE.width, size.width),
    height: Math.max(MIN_WINDOW_SIZE.height, size.height),
  };
}

/** The first-screen browser: as big as the design's, smaller on smaller screens. */
const FIRST_SCREEN = {
  maxSize: { width: 1120, height: 790 },
  minSize: { width: 640, height: 420 },
  /** Width kept free beside the window: the icon column on the left plus a margin. */
  sideRoom: 190,
  /** Height kept free below the window, above the taskbar. */
  bottomRoom: 36,
  top: 18,
  /** Shift right of centre, so the window clears the desktop icons. */
  offsetRight: 110,
  /** Never further left than this: just right of the desktop icon column. */
  minX: 118,
  /** Gap kept on the right edge. */
  rightGap: 50,
} as const;

/**
 * The browser on the first screen fits the viewport, a little right of centre. On a 1440×900
 * screen this gives exactly the design: x 270, y 18, 1120×790.
 */
export function firstScreenBrowserBounds(viewport: Size): Bounds {
  const { maxSize, minSize, sideRoom, bottomRoom, top, offsetRight, minX, rightGap } = FIRST_SCREEN;
  const width = Math.max(minSize.width, Math.min(maxSize.width, viewport.width - sideRoom));
  const height = Math.max(
    minSize.height,
    Math.min(maxSize.height, viewport.height - TASKBAR_HEIGHT.desktop - bottomRoom),
  );
  const centredX = Math.round((viewport.width - width) / 2) + offsetRight;
  const x = Math.max(minX, Math.min(centredX, viewport.width - width - rightGap));
  return { x, y: top, width, height };
}

/**
 * Shrinks a window that is bigger than the desktop (the screen above the taskbar) and moves it
 * fully on screen. Sizes come from the 1440×900 design, so on a small laptop they can be too big.
 */
export function fitToScreen(bounds: Bounds, viewport: Size): Bounds {
  const screenHeight = viewport.height - TASKBAR_HEIGHT.desktop;
  const width = Math.min(bounds.width, viewport.width);
  const height = Math.min(bounds.height, screenHeight);
  return {
    width,
    height,
    x: Math.max(0, Math.min(bounds.x, viewport.width - width)),
    y: Math.max(0, Math.min(bounds.y, screenHeight - height)),
  };
}

/** Dialogs that belong to the Start menu (Run) open just above the taskbar. */
export function aboveTaskbar(bounds: Bounds, viewport: Size): Bounds {
  return {
    ...bounds,
    y: Math.max(0, viewport.height - TASKBAR_HEIGHT.desktop - bounds.height - 6),
  };
}
