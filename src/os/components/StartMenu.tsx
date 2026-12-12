import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactElement } from 'react';
import { osBrand } from '@/content/content';
import { useRovingFocus } from '@/hooks/useRovingFocus';
import { cn } from '@/lib/cn';
import { useAppCatalog } from '../appCatalog';
import type { ShellAction, StartMenuEntry, StartSubmenu } from '../types';
import { StartMenuButton } from './StartMenuButton';
import { StartSubmenuPanel } from './StartSubmenuPanel';

export interface StartMenuProps {
  id: string;
  isMobile: boolean;
  /** Open with Programs expanded (the tour scene). */
  initialSubmenuId?: string | null;
  onChoose: (action: ShellAction) => void;
  /** `restoreFocus`: send focus back to the Start button (Escape). */
  onClose: (restoreFocus: boolean) => void;
}

/** Desktop row heights: a button is `h-36`; a separator is a 2px line with 3px margins. */
const ROW_HEIGHT = 36;
const SEPARATOR_HEIGHT = 8;

/** A desktop submenu lines up with its own row, so it opens at the height of the rows above. */
function submenuTop(entries: readonly StartMenuEntry[], submenuId: string): number {
  const above = entries.slice(
    0,
    entries.findIndex((entry) => entry.id === submenuId),
  );
  return above.reduce(
    (top, entry) => top + (entry.kind === 'separator' ? SEPARATOR_HEIGHT : ROW_HEIGHT),
    0,
  );
}

function isSubmenu(entry: StartMenuEntry): entry is StartSubmenu {
  return entry.kind === 'submenu';
}

/** The Start menu. Focus moves into it when it opens. */
export function StartMenu({
  id,
  isMobile,
  initialSubmenuId = null,
  onChoose,
  onClose,
}: StartMenuProps): ReactElement {
  const { startMenu } = useAppCatalog();
  const choosable = startMenu.filter((entry) => entry.kind !== 'separator');
  const submenuDomId = useId();
  const [openSubmenuId, setOpenSubmenuId] = useState(initialSubmenuId);
  // Keyboard opens focus the submenu's first row; hovering leaves focus where it is.
  const [isSubmenuFocused, setIsSubmenuFocused] = useState(false);
  const { itemRef, focusItem, handleNavigationKey } = useRovingFocus();
  const listRef = useRef<HTMLDivElement>(null);
  const openSubmenu = startMenu.filter(isSubmenu).find((entry) => entry.id === openSubmenuId);

  // Focus the list, not a row: nothing is highlighted until the arrow keys move into it.
  useEffect(() => {
    listRef.current?.focus();
  }, []);

  function showSubmenu(submenuId: string | null, shouldFocus: boolean): void {
    setOpenSubmenuId(submenuId);
    setIsSubmenuFocused(shouldFocus);
  }

  function closeSubmenu(): void {
    const triggerIndex = choosable.findIndex((entry) => entry.id === openSubmenuId);
    showSubmenu(null, false);
    focusItem(triggerIndex);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>): void {
    if (event.key === 'Escape') {
      event.preventDefault();
      onClose(true);
      return;
    }
    if (event.key === 'Tab') onClose(false);
  }

  function handleTriggerKeyDown(submenuId: string, event: KeyboardEvent<HTMLButtonElement>): void {
    if (event.key !== 'ArrowRight' && event.key !== 'Enter' && event.key !== ' ') return;
    event.preventDefault();
    event.stopPropagation();
    showSubmenu(submenuId, true);
  }

  return (
    // The container only catches Escape/Tab bubbling up from the two menus inside it.
    <div
      id={id}
      role="presentation"
      onKeyDown={handleKeyDown}
      className={cn(
        'absolute left-2 z-(--z-start-menu) box-border flex bg-face p-3 bevel-menu',
        isMobile ? 'bottom-50 w-[min(320px,calc(100%-4px))]' : 'bottom-38 w-252',
      )}
    >
      <div
        aria-hidden="true"
        className="flex w-30 shrink-0 items-end justify-center pb-10 start-banner"
      >
        <span className="rotate-180 font-pixel text-20 whitespace-nowrap text-white [writing-mode:vertical-rl]">
          <b>{osBrand.owner}</b> {osBrand.product}{' '}
          <span className="text-banner-text">{osBrand.edition}</span>
        </span>
      </div>
      <div
        ref={listRef}
        role="menu"
        aria-label="Start menu"
        tabIndex={-1}
        onKeyDown={handleNavigationKey}
        className="flex min-w-0 grow flex-col p-1 outline-none"
      >
        {startMenu.map((entry) => {
          if (entry.kind === 'separator') {
            return <span key={entry.id} role="separator" className="mx-2 my-3 etched-horizontal" />;
          }
          const index = choosable.indexOf(entry);
          if (entry.kind === 'submenu') {
            return (
              <StartMenuButton
                key={entry.id}
                ref={itemRef(index)}
                label={entry.label}
                icon={entry.icon}
                isMobile={isMobile}
                submenu={{ isOpen: openSubmenuId === entry.id, id: submenuDomId }}
                onClick={() => {
                  showSubmenu(openSubmenuId === entry.id ? null : entry.id, isMobile);
                }}
                onPointerEnter={
                  isMobile
                    ? undefined
                    : () => {
                        showSubmenu(entry.id, false);
                      }
                }
                onKeyDown={(event) => {
                  handleTriggerKeyDown(entry.id, event);
                }}
              />
            );
          }
          return (
            <StartMenuButton
              key={entry.id}
              ref={itemRef(index)}
              label={entry.label}
              icon={entry.icon}
              isMobile={isMobile}
              onClick={() => {
                onChoose(entry.action);
              }}
              onPointerEnter={
                isMobile
                  ? undefined
                  : () => {
                      showSubmenu(null, false);
                    }
              }
            />
          );
        })}
      </div>
      {openSubmenu && (
        <StartSubmenuPanel
          key={openSubmenu.id}
          id={submenuDomId}
          submenu={openSubmenu}
          top={submenuTop(startMenu, openSubmenu.id)}
          isMobile={isMobile}
          shouldFocusFirst={isSubmenuFocused}
          onChoose={onChoose}
          onBack={closeSubmenu}
        />
      )}
    </div>
  );
}
