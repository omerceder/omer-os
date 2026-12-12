import { createContext, use } from 'react';

/** What the pages need from the browser around them. `site/` knows nothing else about the OS. */
export interface SiteContextValue {
  /** Phone layout: tighter padding and a smaller title. */
  isCompact: boolean;
  openMail: () => void;
  openResume: () => void;
}

export const SiteContext = createContext<SiteContextValue | null>(null);

export function useSite(): SiteContextValue {
  const site = use(SiteContext);
  if (!site) throw new Error('useSite must be used inside <SiteContext>');
  return site;
}
