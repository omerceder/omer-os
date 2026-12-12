import type { ReactElement } from 'react';
import { formatCounter } from './logic';

export interface LedCounterProps {
  value: number;
  /** Read out instead of the digits, e.g. "Mines left". */
  label: string;
}

/** The red-on-black three-digit display. */
export function LedCounter({ value, label }: LedCounterProps): ReactElement {
  const digits = formatCounter(value);
  return (
    <span
      role="img"
      aria-label={`${label}: ${String(value)}`}
      className="flex h-26 w-42 items-center justify-center bg-black font-terminal text-30 leading-none text-mine-led"
    >
      {digits}
    </span>
  );
}
