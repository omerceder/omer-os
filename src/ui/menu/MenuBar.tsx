import { useEffect, useRef, useState, type ReactElement } from 'react';
import { cn } from '@/lib/cn';
import { MenuPopup } from './MenuPopup';
import { MnemonicLabel } from './MnemonicLabel';
import type { MenuBarMenu } from './types';

/**
 * `spaced`: browser, Mail and Paint (14px gaps, titles are decorative).
 * `buttons`: My Computer (each title is padded like a button, one opens a real menu).
 */
export type MenuBarLayout = 'spaced' | 'buttons';

const LAYOUT_CLASS: Readonly<Record<MenuBarLayout, { bar: string; title: string }>> = {
  spaced: { bar: 'flex gap-14 px-8 py-3 text-13', title: '' },
  buttons: { bar: 'relative z-2 flex items-center gap-2 px-4 py-2 text-13', title: 'px-6 py-2' },
};

export interface MenuBarProps {
  menus: readonly MenuBarMenu[];
  layout?: MenuBarLayout;
  className?: string;
}

/** Window menu bar. Menus without entries render as plain titles, so
 * the chrome looks complete without menus that would do nothing. */
export function MenuBar({ menus, layout = 'spaced', className }: MenuBarProps): ReactElement {
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const triggerRefs = useRef(new Map<string, HTMLButtonElement>());
  const hasRealMenus = menus.some((menu) => menu.entries !== undefined);
  const classes = LAYOUT_CLASS[layout];

  useEffect(() => {
    if (openMenuId === null) return;
    function handlePointerDown(event: PointerEvent): void {
      if (event.target instanceof Node && barRef.current?.contains(event.target)) return;
      setOpenMenuId(null);
    }
    document.addEventListener('pointerdown', handlePointerDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [openMenuId]);

  function closeMenu(menuId: string, restoreFocus: boolean): void {
    setOpenMenuId(null);
    if (restoreFocus) triggerRefs.current.get(menuId)?.focus();
  }

  return (
    <div
      ref={barRef}
      aria-hidden={hasRealMenus ? undefined : true}
      className={cn(classes.bar, className)}
    >
      {menus.map((menu) => {
        if (!menu.entries) {
          return (
            <span
              key={menu.id}
              aria-hidden={hasRealMenus ? true : undefined}
              // Decorative: the arrow cursor says it isn't a link or a text field.
              className={cn('cursor-default', classes.title)}
            >
              <MnemonicLabel label={menu.label} mnemonic={menu.mnemonic} />
            </span>
          );
        }
        const isOpen = openMenuId === menu.id;
        return (
          <span key={menu.id} className="relative">
            <button
              ref={(element) => {
                if (element) triggerRefs.current.set(menu.id, element);
                else triggerRefs.current.delete(menu.id);
              }}
              type="button"
              aria-haspopup="menu"
              aria-expanded={isOpen}
              onClick={() => {
                setOpenMenuId(isOpen ? null : menu.id);
              }}
              onKeyDown={(event) => {
                if (event.key === 'ArrowDown') {
                  event.preventDefault();
                  setOpenMenuId(menu.id);
                }
              }}
              className={cn(
                'cursor-pointer border-0 font-inherit text-13 focus-dotted',
                classes.title,
                isOpen ? 'bg-navy text-white' : 'bg-transparent text-black',
              )}
            >
              <MnemonicLabel label={menu.label} mnemonic={menu.mnemonic} />
            </button>
            {isOpen && (
              <MenuPopup
                label={menu.label}
                entries={menu.entries}
                onClose={(restoreFocus) => {
                  closeMenu(menu.id, restoreFocus);
                }}
              />
            )}
          </span>
        );
      })}
    </div>
  );
}
