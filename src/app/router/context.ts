import { createContext } from 'react';
import type { Route } from './routes';

export interface RouterValue {
  route: Route;
  /** Pushes a history entry (or replaces the current one) and shows the new route. */
  navigate: (path: string, options?: { replace?: boolean }) => void;
  canGoBack: boolean;
  canGoForward: boolean;
  /** `history.back()`, only within the site's own entries. */
  goBack: () => void;
  goForward: () => void;
}

export const RouterContext = createContext<RouterValue | null>(null);
