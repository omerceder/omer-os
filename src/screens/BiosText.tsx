import type { ReactElement } from 'react';
import type { BiosLine, BiosTone } from '@/content/types';

const TONE_CLASS: Readonly<Record<BiosTone, string | undefined>> = {
  grey: undefined,
  white: 'text-bios-white',
  yellow: 'text-bios-yellow',
  cyan: 'text-bios-cyan',
  green: 'text-bios-green',
};

export interface BiosTextProps {
  line: BiosLine;
}

/** One BIOS line: plain grey text with coloured segments. */
export function BiosText({ line }: BiosTextProps): ReactElement {
  return (
    <>
      {line.map((segment) => {
        const toneClass = TONE_CLASS[segment.tone ?? 'grey'];
        return toneClass ? (
          <span key={segment.text} className={toneClass}>
            {segment.text}
          </span>
        ) : (
          segment.text
        );
      })}
    </>
  );
}
