import { useEffect, type KeyboardEvent, type ReactElement } from 'react';
import { cn } from '@/lib/cn';
import { MnemonicLabel } from './MnemonicLabel';
import type { MenuCommand, MenuEntry } from './types';
import { useRovingFocus } from '@/hooks/useRovingFocus';

export interface MenuPopupProps {
  label: string;
  entries: readonly MenuEntry[];
  /** `restoreFocus`: put focus back on the menu's trigger (Escape), not on a chosen command. */
  onClose: (restoreFocus: boolean) => void;
  className?: string;
}

function isCommand(entry: MenuEntry): entry is MenuCommand {
  return entry.kind === 'command';
}

/** Drop-down list of a menu-bar menu (My Computer › Help). Focus moves into it on open. */
export function MenuPopup({ label, entries, onClose, className }: MenuPopupProps): ReactElement {
  const { itemRef, focusFirst, handleNavigationKey } = useRovingFocus();
  const commandIndexById = new Map(
    entries.filter(isCommand).map((command, index) => [command.id, index]),
  );

  // Focus moves into the menu when it opens (focusFirst is stable, so this runs once).
  useEffect(() => {
    focusFirst();
  }, [focusFirst]);

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>): void {
    if (event.key === 'Escape') {
      event.preventDefault();
      onClose(true);
      return;
    }
    if (event.key === 'Tab') {
      onClose(false);
      return;
    }
    handleNavigationKey(event);
  }

  return (
    <div
      role="menu"
      aria-label={label}
      tabIndex={-1}
      onKeyDown={handleKeyDown}
      className={cn(
        'absolute top-full left-0 flex w-200 flex-col bg-face p-3 bevel-popup',
        className,
      )}
    >
      {entries.map((entry) => {
        if (entry.kind === 'separator') {
          return <span key={entry.id} role="separator" className="mx-2 my-3 etched-horizontal" />;
        }
        const refIndex = commandIndexById.get(entry.id) ?? -1;
        return (
          <button
            key={entry.id}
            ref={itemRef(refIndex)}
            type="button"
            role="menuitem"
            disabled={entry.isDisabled}
            onClick={() => {
              onClose(false);
              entry.onSelect?.();
            }}
            className={cn(
              'h-26 border-0 bg-transparent px-20 text-left font-inherit text-13 text-black',
              entry.isDisabled ? 'text-disabled' : 'cursor-pointer menu-item-highlight',
            )}
          >
            <MnemonicLabel label={entry.label} mnemonic={entry.mnemonic} />
          </button>
        );
      })}
    </div>
  );
}
