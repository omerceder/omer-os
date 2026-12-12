import type { ReactElement } from 'react';
import { cn } from '@/lib/cn';

export type TitleBarGlyph = 'minimize' | 'maximize' | 'close';

// 8×7 pixel glyphs drawn at 16×14.
const GLYPH_PATHS: Readonly<Record<TitleBarGlyph, string>> = {
  minimize: 'M1 5h5v2H1z',
  maximize: 'M0 0h8v7H0z M1 2v4h6V2z',
  close:
    'M0 0h2v1h1v1h2V1h1V0h2v1H7v1H6v1H5v1h1v1h1v1h1v1H6V6H5V5H3v1H2v1H0V6h1V5h1V4h1V3H2V2H1V1H0z',
};

export interface TitleBarButtonProps {
  glyph: TitleBarGlyph;
  label: string;
  onClick: () => void;
  className?: string;
}

/** The 22×20 minimise / maximise / close buttons at the right of a title bar. */
export function TitleBarButton({
  glyph,
  label,
  onClick,
  className,
}: TitleBarButtonProps): ReactElement {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={cn(
        'flex h-20 w-22 cursor-pointer items-center justify-center border-0 bg-face p-0 bevel-raised focus-dotted active:bevel-pressed',
        className,
      )}
    >
      <svg width="16" height="14" viewBox="0 0 8 7" shapeRendering="crispEdges" aria-hidden="true">
        <path d={GLYPH_PATHS[glyph]} fill="#000000" fillRule="evenodd" />
      </svg>
    </button>
  );
}
