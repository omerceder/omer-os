import type { ReactElement, ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { TOP_ANCHOR } from '../anchors';
import { useSite } from '../siteContext';

export interface HomeLayoutProps {
  children: ReactNode;
}

/** The checkerboard page with a 920px column, shared by the homepage and case studies. */
export function HomeLayout({ children }: HomeLayoutProps): ReactElement {
  const { isCompact } = useSite();
  return (
    <div
      id={TOP_ANCHOR}
      className={cn(
        'box-border w-full site-wallpaper font-page text-14 leading-[1.6] text-black',
        isCompact ? 'px-8 pt-10 pb-28' : 'px-16 pt-20 pb-40',
      )}
    >
      <div className="mx-auto flex max-w-920 flex-col gap-16">{children}</div>
    </div>
  );
}
