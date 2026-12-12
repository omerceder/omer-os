import type { ReactElement, Ref } from 'react';
import { cn } from '@/lib/cn';
import { OsLogo } from '@/ui';

export interface StartButtonProps {
  isOpen: boolean;
  isMobile: boolean;
  menuId: string;
  onToggle: () => void;
  ref?: Ref<HTMLButtonElement>;
}

/** The Start button. Looks pushed in while the menu is open. */
export function StartButton({
  isOpen,
  isMobile,
  menuId,
  onToggle,
  ref,
}: StartButtonProps): ReactElement {
  return (
    <button
      ref={ref}
      type="button"
      aria-haspopup="menu"
      aria-expanded={isOpen}
      aria-controls={isOpen ? menuId : undefined}
      onClick={onToggle}
      className={cn(
        'flex shrink-0 cursor-pointer items-center gap-6 border-0 bg-face pr-10 pl-5 font-pixel text-17 font-bold text-black focus-dotted',
        isMobile ? 'h-44' : 'h-32',
        isOpen ? 'bevel-pressed' : 'bevel-raised active:bevel-pressed',
      )}
    >
      <OsLogo size={24} />
      Start
    </button>
  );
}
