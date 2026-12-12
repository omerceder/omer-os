import { memo, type ReactElement } from 'react';
import { CANVAS_HEIGHT, CANVAS_WIDTH, PALETTE } from './logic';
import { PaintPicture } from './PaintPicture';
import type { CanvasHandlers, Stroke } from './usePaint';

export interface PaintCanvasProps {
  strokes: readonly Stroke[];
  liveStroke: Stroke | null;
  handlers: CanvasHandlers;
}

/** A finished stroke never changes, so it renders once, however long the drawing grows. */
const StrokePath = memo(function StrokePath({ stroke }: { stroke: Stroke }): ReactElement {
  return <path d={stroke.d} fill={PALETTE[stroke.colourIndex]} />;
});

// The three navy resize handles on the canvas edges. Decorative.
const HANDLE = 'absolute size-4 bg-navy';

/**
 * The white drawing surface. SVG, not <canvas>: the design's picture is SVG, so this matches it
 * exactly, and strokes are crisp pixel squares, one path per stroke.
 */
export function PaintCanvas({ strokes, liveStroke, handlers }: PaintCanvasProps): ReactElement {
  return (
    <div
      role="region"
      aria-label="Canvas"
      // On a phone the canvas scrolls inside this well, so the keyboard must be able to reach
      // it (axe scrollable-region-focusable).
      // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
      tabIndex={0}
      className="min-w-0 grow overflow-auto bg-shade p-4 bevel-paint-well focus-dotted"
    >
      <div className="relative h-330 w-520">
        <svg
          width={CANVAS_WIDTH}
          height={CANVAS_HEIGHT}
          viewBox={`0 0 ${String(CANVAS_WIDTH)} ${String(CANVAS_HEIGHT)}`}
          shapeRendering="crispEdges"
          role="img"
          aria-label="Drawing canvas. A rocket flying towards a ringed planet, captioned hi, recruiter. Drag to draw."
          className="block cursor-crosshair touch-none bg-white"
          {...handlers}
        >
          <PaintPicture />
          {strokes.map((stroke) => (
            <StrokePath key={stroke.id} stroke={stroke} />
          ))}
          {liveStroke && <StrokePath stroke={liveStroke} />}
        </svg>
        <span aria-hidden="true" className={`${HANDLE} -right-4 -bottom-4`} />
        <span aria-hidden="true" className={`${HANDLE} top-163 -right-4`} />
        <span aria-hidden="true" className={`${HANDLE} -bottom-4 left-258`} />
      </div>
    </div>
  );
}
