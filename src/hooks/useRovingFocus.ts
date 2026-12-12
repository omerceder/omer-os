import { useCallback, useRef, type KeyboardEvent } from 'react';
import { isMenuNavigationKey, nextEnabledIndex } from '@/ui/menu/menuLogic';
import { useRefCallbacks } from './useRefCallbacks';

export interface RovingFocus {
  /** Ref callback for item `index`. */
  itemRef: (index: number) => (element: HTMLElement | null) => void;
  focusItem: (index: number) => void;
  /** Focuses the first item that isn't disabled. */
  focusFirst: () => void;
  /** Moves focus for ArrowUp/ArrowDown/Home/End. Returns whether it handled the key. */
  handleNavigationKey: (event: KeyboardEvent) => boolean;
}

/** Which items can take focus: mounted and not disabled. */
function enabledItems(items: readonly (HTMLElement | null)[]): boolean[] {
  return items.map((item) => item !== null && !item.hasAttribute('disabled'));
}

/** Arrow-key focus movement through a menu's items (wrapping, like Windows menus). */
export function useRovingFocus(): RovingFocus {
  const itemsRef = useRef<(HTMLElement | null)[]>([]);

  const itemRef = useRefCallbacks<number, HTMLElement>((index, element) => {
    itemsRef.current[index] = element;
  });

  const focusItem = useCallback((index: number) => {
    itemsRef.current[index]?.focus();
  }, []);

  const focusFirst = useCallback(() => {
    itemsRef.current[nextEnabledIndex(enabledItems(itemsRef.current), -1, 'Home')]?.focus();
  }, []);

  const handleNavigationKey = useCallback((event: KeyboardEvent) => {
    if (!isMenuNavigationKey(event.key)) return false;
    event.preventDefault();
    const items = itemsRef.current;
    const current = items.findIndex((item) => item === document.activeElement);
    const next = nextEnabledIndex(enabledItems(items), current, event.key);
    items[next]?.focus();
    return true;
  }, []);

  return { itemRef, focusItem, focusFirst, handleNavigationKey };
}
