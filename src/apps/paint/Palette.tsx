import type { ReactElement } from 'react';
import { cn } from '@/lib/cn';
import { PALETTE } from './logic';

export interface PaletteProps {
  colourIndex: number;
  onSelect: (index: number) => void;
}

/** The current colour and the 28 swatches. */
export function Palette({ colourIndex, onSelect }: PaletteProps): ReactElement {
  return (
    <div className="flex items-center gap-6 px-4 pt-4 pb-3">
      <div aria-hidden="true" className="relative size-32 shrink-0 bg-face bevel-status">
        <span className="absolute right-4 bottom-4 size-14 bg-white ring-1 ring-shade" />
        <span
          className="absolute top-4 left-4 size-14 ring-1 ring-shade"
          // The picked colour is data, not a design token.
          style={{ backgroundColor: PALETTE[colourIndex] }}
        />
      </div>
      <div
        role="radiogroup"
        aria-label="Colours"
        className="grid grid-cols-[repeat(14,16px)] gap-1"
      >
        {PALETTE.map((hex, index) => (
          <button
            key={hex}
            type="button"
            role="radio"
            aria-checked={index === colourIndex}
            aria-label={`Colour ${hex}`}
            onClick={() => {
              onSelect(index);
            }}
            className={cn(
              'size-16 cursor-pointer border-0 p-0 focus-dotted',
              index === colourIndex ? 'paint-swatch-selected' : 'bevel-status',
            )}
            style={{ backgroundColor: hex }}
          />
        ))}
      </div>
    </div>
  );
}
