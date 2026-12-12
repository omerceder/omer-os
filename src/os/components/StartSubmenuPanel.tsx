import { useEffect, type KeyboardEvent, type ReactElement } from 'react';
import { useRovingFocus } from '@/hooks/useRovingFocus';
import { cn } from '@/lib/cn';
import type { ShellAction, StartMenuItem, StartSubmenu } from '../types';
import { StartMenuButton } from './StartMenuButton';

export interface StartSubmenuPanelProps {
  id: string;
  submenu: StartSubmenu;
  /** Distance from the Start menu's top edge on desktop. */
  top: number;
  isMobile: boolean;
  /** Move focus into the panel when it opens (keyboard), not when it opens on hover. */
  shouldFocusFirst: boolean;
  onChoose: (action: ShellAction) => void;
  /** Close just this panel and return focus to its trigger (Left arrow, Escape, Back). */
  onBack: () => void;
}

/**
 * A Start submenu: beside the menu on desktop, covering it on
 * phones with a Back row first.
 */
export function StartSubmenuPanel({
  id,
  submenu,
  top,
  isMobile,
  shouldFocusFirst,
  onChoose,
  onBack,
}: StartSubmenuPanelProps): ReactElement {
  const { itemRef, focusFirst, handleNavigationKey } = useRovingFocus();
  const items = submenu.entries.filter((entry): entry is StartMenuItem => entry.kind === 'item');
  const offset = isMobile ? 1 : 0;

  useEffect(() => {
    if (shouldFocusFirst) focusFirst();
  }, [shouldFocusFirst, focusFirst]);

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>): void {
    if (handleNavigationKey(event)) return;
    if (event.key === 'ArrowLeft' || event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      onBack();
    }
  }

  return (
    <div
      id={id}
      role="menu"
      aria-label={submenu.label}
      tabIndex={-1}
      onKeyDown={handleKeyDown}
      className={cn(
        'absolute box-border flex flex-col bg-face p-3 bevel-menu outline-none',
        isMobile ? 'top-0 left-0 min-h-full w-full' : 'left-[calc(100%-3px)] w-220',
      )}
      style={isMobile ? undefined : { top }}
    >
      {isMobile && (
        <StartMenuButton ref={itemRef(0)} label="Back" icon="back" isMobile onClick={onBack} />
      )}
      {submenu.entries.map((entry) => {
        if (entry.kind === 'heading') {
          return (
            <span
              key={entry.id}
              role="presentation"
              className="px-8 pt-6 pb-2 text-11 font-bold text-muted"
            >
              {entry.label}
            </span>
          );
        }
        return (
          <StartMenuButton
            key={entry.id}
            ref={itemRef(items.indexOf(entry) + offset)}
            label={entry.label}
            icon={entry.icon}
            isMobile={isMobile}
            onClick={() => {
              onChoose(entry.action);
            }}
          />
        );
      })}
    </div>
  );
}
