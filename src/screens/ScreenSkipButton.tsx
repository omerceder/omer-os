import type { ReactElement } from 'react';

export interface ScreenSkipButtonProps {
  label: string;
  onSkip: () => void;
}

/**
 * A transparent button over a whole full-screen screen, so "click anywhere" also works with the
 * keyboard and is announced (the design uses a full-screen link).
 */
export function ScreenSkipButton({ label, onSkip }: ScreenSkipButtonProps): ReactElement {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onSkip}
      className="absolute inset-0 m-0 cursor-default border-0 bg-transparent p-0 outline-none"
    />
  );
}
