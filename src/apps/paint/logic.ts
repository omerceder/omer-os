/** Pixel Paint's drawing rules, free of React so they can be tested. */
import type { IconKind } from '@/ui';

export const CANVAS_WIDTH = 520;
export const CANVAS_HEIGHT = 330;

/** The 28 colours, in palette order (two rows of 14). */
export const PALETTE = [
  '#000000',
  '#808080',
  '#800000',
  '#808000',
  '#008000',
  '#008080',
  '#000080',
  '#800080',
  '#808040',
  '#004040',
  '#0080ff',
  '#004080',
  '#8000ff',
  '#804000',
  '#ffffff',
  '#c0c0c0',
  '#ff0000',
  '#ffff00',
  '#00ff00',
  '#00ffff',
  '#0000ff',
  '#ff00ff',
  '#ffff80',
  '#00ff80',
  '#80ffff',
  '#8080ff',
  '#ff0080',
  '#ff8040',
] as const;

/** The eraser paints with white. */
export const WHITE_INDEX = 14;

export type PaintTool =
  | 'lasso'
  | 'select'
  | 'eraser'
  | 'fill'
  | 'picker'
  | 'search'
  | 'pencil'
  | 'brush'
  | 'spray'
  | 'text'
  | 'line'
  | 'curve'
  | 'rect'
  | 'poly'
  | 'ellipse'
  | 'rrect';

export const TOOLS: readonly { id: PaintTool & IconKind; label: string }[] = [
  { id: 'lasso', label: 'Free-form select' },
  { id: 'select', label: 'Select' },
  { id: 'eraser', label: 'Eraser' },
  { id: 'fill', label: 'Fill with colour' },
  { id: 'picker', label: 'Pick colour' },
  { id: 'search', label: 'Magnifier' },
  { id: 'pencil', label: 'Pencil' },
  { id: 'brush', label: 'Brush' },
  { id: 'spray', label: 'Airbrush' },
  { id: 'text', label: 'Text' },
  { id: 'line', label: 'Line' },
  { id: 'curve', label: 'Curve' },
  { id: 'rect', label: 'Rectangle' },
  { id: 'poly', label: 'Polygon' },
  { id: 'ellipse', label: 'Ellipse' },
  { id: 'rrect', label: 'Rounded rectangle' },
];

export type Point = readonly [x: number, y: number];

/** Only these four draw; the others can be selected but do nothing. */
export function isDrawingTool(tool: PaintTool): boolean {
  return tool === 'pencil' || tool === 'brush' || tool === 'spray' || tool === 'eraser';
}

function penWidth(tool: PaintTool): number {
  if (tool === 'eraser') return 14;
  return tool === 'brush' ? 6 : 2;
}

/** Which palette colour a stroke goes into: the eraser always paints white. */
export function strokeColour(tool: PaintTool, colourIndex: number): number {
  return tool === 'eraser' ? WHITE_INDEX : colourIndex;
}

/** SVG path data for one dab of the tool at a point. The airbrush scatters 7 single pixels. */
export function stamp(tool: PaintTool, [x, y]: Point, random: () => number = Math.random): string {
  if (tool === 'spray') {
    let path = '';
    for (let dot = 0; dot < 7; dot++) {
      const angle = random() * Math.PI * 2;
      const radius = random() * 9;
      path += `M${String(Math.round(x + Math.cos(angle) * radius))} ${String(Math.round(y + Math.sin(angle) * radius))}h1v1h-1z`;
    }
    return path;
  }
  const width = penWidth(tool);
  const half = Math.floor(width / 2);
  return `M${String(x - half)} ${String(y - half)}h${String(width)}v${String(width)}h-${String(width)}z`;
}

/** Dabs from `from` (exclusive) to `to`, close enough together to read as a line. */
export function strokeBetween(
  tool: PaintTool,
  from: Point,
  to: Point,
  random: () => number = Math.random,
): string {
  const dx = to[0] - from[0];
  const dy = to[1] - from[1];
  const spacing = Math.max(1, penWidth(tool) / 2);
  const steps = Math.max(1, Math.ceil(Math.max(Math.abs(dx), Math.abs(dy)) / spacing));
  let path = '';
  for (let step = 1; step <= steps; step++) {
    const point: Point = [
      Math.round(from[0] + (dx * step) / steps),
      Math.round(from[1] + (dy * step) / steps),
    ];
    path += stamp(tool, point, random);
  }
  return path;
}

/** A pointer position in canvas pixels, whatever size the canvas is shown at. */
export function canvasPoint(
  clientX: number,
  clientY: number,
  rect: { left: number; top: number; width: number; height: number },
): Point {
  return [
    Math.round(((clientX - rect.left) * CANVAS_WIDTH) / rect.width),
    Math.round(((clientY - rect.top) * CANVAS_HEIGHT) / rect.height),
  ];
}
