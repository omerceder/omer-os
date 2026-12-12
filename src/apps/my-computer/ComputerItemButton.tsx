import type { ReactElement } from 'react';
import type { ComputerItem } from '@/content/types';
import { cn } from '@/lib/cn';
import { PixelIcon } from '@/ui';

export interface ComputerItemButtonProps {
  item: ComputerItem;
  isSelected: boolean;
  /** Phones open on a single tap; desktops select on click and open on double-click. */
  isMobile: boolean;
  onSelect: (id: string) => void;
  onOpen: (item: ComputerItem) => void;
}

/** One drive or shortcut: the desktop icon look, with black text on the white well. */
export function ComputerItemButton({
  item,
  isSelected,
  isMobile,
  onSelect,
  onOpen,
}: ComputerItemButtonProps): ReactElement {
  return (
    <button
      type="button"
      aria-pressed={isSelected}
      onClick={() => {
        if (isMobile) onOpen(item);
        else onSelect(item.id);
      }}
      onDoubleClick={() => {
        onOpen(item);
      }}
      onKeyDown={(event) => {
        if (event.key !== 'Enter') return;
        event.preventDefault();
        onOpen(item);
      }}
      className="flex w-88 cursor-pointer flex-col items-center gap-4 border-0 bg-transparent px-2 py-4 font-inherit focus-dotted"
    >
      <span className={cn('block', isSelected && 'icon-selected')}>
        <PixelIcon kind={item.icon} size={32} />
      </span>
      <span
        className={cn(
          'px-3 py-1 text-center text-12 leading-[1.25] text-black',
          isSelected && 'bg-navy text-white',
        )}
      >
        {item.label}
      </span>
    </button>
  );
}
