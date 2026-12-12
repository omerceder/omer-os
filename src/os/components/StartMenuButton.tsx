import type { KeyboardEvent, ReactElement, Ref } from 'react';
import { cn } from '@/lib/cn';
import { PixelIcon, type IconKind } from '@/ui';

export interface StartMenuButtonProps {
  label: string;
  icon: IconKind;
  isMobile: boolean;
  /** For submenu triggers: shows the ▶ arrow and the open (highlighted) state. */
  submenu?: { isOpen: boolean; id: string } | undefined;
  onClick: () => void;
  onPointerEnter?: (() => void) | undefined;
  onKeyDown?: ((event: KeyboardEvent<HTMLButtonElement>) => void) | undefined;
  ref?: Ref<HTMLButtonElement>;
}

/** One Start-menu row: icon, label and, for submenus, an arrow. */
export function StartMenuButton({
  label,
  icon,
  isMobile,
  submenu,
  onClick,
  onPointerEnter,
  onKeyDown,
  ref,
}: StartMenuButtonProps): ReactElement {
  const isOpen = submenu?.isOpen ?? false;
  return (
    <button
      ref={ref}
      type="button"
      role="menuitem"
      tabIndex={-1}
      aria-haspopup={submenu ? 'menu' : undefined}
      aria-expanded={submenu ? isOpen : undefined}
      aria-controls={submenu && isOpen ? submenu.id : undefined}
      onClick={onClick}
      onPointerEnter={onPointerEnter}
      onKeyDown={onKeyDown}
      className={cn(
        'flex shrink-0 cursor-pointer items-center gap-10 border-0 px-8 text-left font-inherit menu-item-highlight',
        isMobile ? 'h-48 text-15' : 'h-36 text-13',
        isOpen ? 'bg-navy text-white' : 'bg-transparent text-black',
      )}
    >
      <PixelIcon kind={icon} size={isMobile ? 32 : 24} />
      <span className="grow">{label}</span>
      {submenu && (
        <span aria-hidden="true" className="text-10">
          ▶
        </span>
      )}
    </button>
  );
}
