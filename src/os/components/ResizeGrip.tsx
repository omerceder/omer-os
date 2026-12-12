import type { ReactElement } from 'react';
import type { WindowDragHandlers } from '../window-manager/useWindowDrag';

export interface ResizeGripProps {
  dragHandlers: WindowDragHandlers;
}

/** Bottom-right diagonal grip. Mouse/touch only: every window opens at a usable size. */
export function ResizeGrip({ dragHandlers }: ResizeGripProps): ReactElement {
  return (
    <span
      aria-hidden="true"
      {...dragHandlers}
      className="absolute right-2 bottom-2 size-14 cursor-nwse-resize touch-none"
    >
      <svg width="14" height="14" viewBox="0 0 14 14" shapeRendering="crispEdges" className="block">
        <path d="M13 3L3 13M13 7L7 13M13 11L11 13" stroke="#ffffff" />
        <path d="M13 4L4 13M13 8L8 13M13 12L12 13" stroke="#808080" />
      </svg>
    </span>
  );
}
