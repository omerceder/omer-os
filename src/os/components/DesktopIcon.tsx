import type { KeyboardEvent, ReactElement } from 'react';
import { cn } from '@/lib/cn';
import { PixelIcon } from '@/ui';
import type { DesktopIconDefinition } from '../types';
import { ShortcutBadge } from './ShortcutBadge';

export interface DesktopIconProps {
  icon: DesktopIconDefinition;
  isSelected: boolean;
  /** Phones open on a single tap; desktops select on click and open on double-click. */
  isMobile: boolean;
  onSelect: (id: string) => void;
  onOpen: (icon: DesktopIconDefinition) => void;
}

// Not border-box on purpose: the button is border-box by default and the design's link is not,
// so the shortcut icons sit 2px further right; the visual tests pin that offset.
const ITEM_CLASSES =
  'flex w-88 cursor-pointer flex-col items-center gap-4 border-0 bg-transparent px-2 py-4 font-inherit no-underline focus-dotted';

/** One desktop shortcut: a 32px icon over a white label. */
export function DesktopIcon({
  icon,
  isSelected,
  isMobile,
  onSelect,
  onOpen,
}: DesktopIconProps): ReactElement {
  const picture = (
    <span className={cn('relative block', isSelected && 'icon-selected')}>
      <PixelIcon kind={icon.icon} size={32} />
      {icon.action.kind === 'link' && <ShortcutBadge />}
    </span>
  );
  const label = (
    <span
      className={cn(
        'px-3 py-1 text-center text-12 leading-[1.25] text-white',
        isSelected && 'bg-navy outline-1 outline-white outline-dotted',
      )}
    >
      {icon.label}
    </span>
  );

  if (icon.action.kind === 'link') {
    return (
      <a
        href={icon.action.href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => {
          onSelect(icon.id);
        }}
        className={ITEM_CLASSES}
      >
        {picture}
        {label}
      </a>
    );
  }

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>): void {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    event.preventDefault();
    onOpen(icon);
  }

  return (
    <button
      type="button"
      onClick={() => {
        if (isMobile) onOpen(icon);
        else onSelect(icon.id);
      }}
      onDoubleClick={() => {
        onOpen(icon);
      }}
      onKeyDown={handleKeyDown}
      className={ITEM_CLASSES}
    >
      {picture}
      {label}
    </button>
  );
}
