import { createElement, type ReactElement } from 'react';
import { cn } from '@/lib/cn';
import { ICON_SHAPES, type IconKind } from './icons';
import type { IconSize } from './types';

const SIZE_CLASS: Readonly<Record<IconSize, string>> = {
  16: 'size-16',
  24: 'size-24',
  32: 'size-32',
  64: 'size-64',
};

export interface PixelIconProps {
  kind: IconKind;
  size: IconSize;
  className?: string;
}

/** A pixel-art icon from the design's 16×16 set. Always decorative: label the control around it. */
export function PixelIcon({ kind, size, className }: PixelIconProps): ReactElement {
  const { isCrisp, elements } = ICON_SHAPES[kind];
  return (
    <span className={cn('block shrink-0 leading-0', SIZE_CLASS[size], className)}>
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 16 16"
        shapeRendering={isCrisp ? 'crispEdges' : undefined}
        aria-hidden="true"
        data-icon={kind}
      >
        {elements.map(({ tag, attrs }, index) =>
          // Shapes are static data in paint order, so the index is a stable key.
          createElement(tag, { key: index, ...attrs }),
        )}
      </svg>
    </span>
  );
}
