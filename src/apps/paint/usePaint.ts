import { useEffect, useRef, useState, type PointerEvent } from 'react';
import {
  canvasPoint,
  isDrawingTool,
  stamp,
  strokeBetween,
  strokeColour,
  type PaintTool,
  type Point,
} from './logic';

/** One press-drag-release: crisp pixel squares in one palette colour, as an SVG path. */
export interface Stroke {
  id: number;
  colourIndex: number;
  d: string;
}

export interface CanvasHandlers {
  onPointerDown: (event: PointerEvent<SVGSVGElement>) => void;
  onPointerMove: (event: PointerEvent<SVGSVGElement>) => void;
  onPointerUp: () => void;
  onPointerCancel: () => void;
  onLostPointerCapture: () => void;
  onPointerLeave: () => void;
}

export interface Paint {
  tool: PaintTool;
  colourIndex: number;
  /** Finished strokes, oldest first. They never change, so each one renders once. */
  strokes: readonly Stroke[];
  /** The stroke being drawn, redrawn at most once per frame; null between strokes. */
  liveStroke: Stroke | null;
  /** "x,y" under the pointer, for the status bar. */
  coords: string;
  selectTool: (tool: PaintTool) => void;
  selectColour: (index: number) => void;
  clear: () => void;
  canvas: CanvasHandlers;
}

/**
 * Pixel Paint's state: tool, colour and what has been drawn. Pointer moves
 * only touch refs; one animation frame later the live stroke and the coordinates render, so a
 * fast drag costs one small re-render per frame however many moves arrive.
 */
export function usePaint(): Paint {
  const [tool, setTool] = useState<PaintTool>('pencil');
  const [colourIndex, setColourIndex] = useState(0);
  const [strokes, setStrokes] = useState<readonly Stroke[]>([]);
  const [liveStroke, setLiveStroke] = useState<Stroke | null>(null);
  const [coords, setCoords] = useState('');
  // Where the current stroke last was; null when no button is down.
  const lastPointRef = useRef<Point | null>(null);
  const liveRef = useRef<Stroke | null>(null);
  const coordsRef = useRef('');
  const frameRef = useRef<number | null>(null);
  const nextIdRef = useRef(1);

  useEffect(
    () => () => {
      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
    },
    [],
  );

  function render(): void {
    frameRef.current = null;
    setLiveStroke(liveRef.current && { ...liveRef.current });
    setCoords(coordsRef.current);
  }

  function scheduleRender(): void {
    frameRef.current ??= requestAnimationFrame(render);
  }

  function trackPointer(event: PointerEvent<SVGSVGElement>): Point {
    const point = canvasPoint(
      event.clientX,
      event.clientY,
      event.currentTarget.getBoundingClientRect(),
    );
    coordsRef.current = `${String(point[0])},${String(point[1])}`;
    scheduleRender();
    return point;
  }

  function endStroke(): void {
    lastPointRef.current = null;
    const finished = liveRef.current;
    liveRef.current = null;
    if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
    frameRef.current = null;
    setLiveStroke(null);
    setCoords(coordsRef.current);
    if (finished) setStrokes((current) => [...current, finished]);
  }

  return {
    tool,
    colourIndex,
    strokes,
    liveStroke,
    coords,
    selectTool: setTool,
    selectColour: setColourIndex,
    clear: () => {
      setStrokes([]);
    },
    canvas: {
      onPointerDown: (event) => {
        const point = trackPointer(event);
        if (!isDrawingTool(tool)) return;
        // Keep receiving moves when the pointer leaves the canvas mid-stroke.
        event.currentTarget.setPointerCapture(event.pointerId);
        lastPointRef.current = point;
        liveRef.current = {
          id: nextIdRef.current++,
          colourIndex: strokeColour(tool, colourIndex),
          d: stamp(tool, point),
        };
      },
      onPointerMove: (event) => {
        const point = trackPointer(event);
        const from = lastPointRef.current;
        const live = liveRef.current;
        if (!from || !live) return;
        live.d += strokeBetween(tool, from, point);
        lastPointRef.current = point;
      },
      onPointerUp: endStroke,
      // A phone taking over the touch (a scroll, a system gesture) ends the stroke too.
      onPointerCancel: endStroke,
      onLostPointerCapture: endStroke,
      onPointerLeave: () => {
        if (lastPointRef.current) return;
        coordsRef.current = '';
        scheduleRender();
      },
    },
  };
}
