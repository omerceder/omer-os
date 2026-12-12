import type { ReactElement } from 'react';
import { PixelIcon, type IconKind } from '@/ui';

export interface QuickLaunchButtonProps {
  icon: IconKind;
  label: string;
  onClick: () => void;
}

/** Flat 28px quick-launch button next to Start. */
export function QuickLaunchButton({ icon, label, onClick }: QuickLaunchButtonProps): ReactElement {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="flex size-28 shrink-0 cursor-pointer items-center justify-center border-0 bg-face p-0 focus-dotted active:bevel-pressed"
    >
      <PixelIcon kind={icon} size={16} />
    </button>
  );
}
