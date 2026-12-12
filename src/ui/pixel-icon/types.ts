import type { SVGAttributes } from 'react';

export type IconShapeTag = 'rect' | 'path' | 'circle' | 'ellipse';

export interface IconShapeElement {
  tag: IconShapeTag;
  attrs: Readonly<SVGAttributes<SVGElement>>;
}

export interface IconShape {
  /** Most icons are drawn with `shape-rendering="crispEdges"`; a few curves are anti-aliased in the design. */
  isCrisp: boolean;
  elements: readonly IconShapeElement[];
}

/** The sizes the design draws icons at. */
export type IconSize = 16 | 24 | 32 | 64;
