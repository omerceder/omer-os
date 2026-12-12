import { createContext, use, useEffect } from 'react';

/** Lets the app inside a window replace the registry's title-bar text. */
export const WindowTitleContext = createContext<((title: string) => void) | null>(null);

/**
 * Shows `title` in the window's title bar, e.g. the browser's page title.
 * Outside a window (tests, fixtures) it does nothing.
 */
export function useWindowTitle(title: string): void {
  const setTitle = use(WindowTitleContext);
  useEffect(() => {
    setTitle?.(title);
  }, [setTitle, title]);
}
