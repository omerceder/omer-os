import type { ReactElement } from 'react';
import { homepage } from '@/content/content';
import { cn } from '@/lib/cn';
import { boxClasses } from '../components/boxClasses';
import { useSite } from '../siteContext';
import { MAIN_CONTENT_ID } from '@/lib/skipTarget';

/** "~*~ Welcome to ~*~", the WordArt title, tagline and the construction sign. */
export function Masthead(): ReactElement {
  const { isCompact } = useSite();
  return (
    <header className={cn(boxClasses(isCompact), 'flex flex-col items-center gap-8 text-center')}>
      <p className="m-0 font-serif text-24 text-site-purple italic">{homepage.welcome}</p>
      <h1
        id={MAIN_CONTENT_ID}
        tabIndex={-1}
        className={cn(
          'm-0 w-fit max-w-full site-wordart font-pixel leading-[1.05] font-bold focus-dotted',
          isCompact ? 'text-30' : 'text-64',
        )}
      >
        {homepage.title}
      </h1>
      <p className="m-0 text-16 font-bold text-navy">{homepage.tagline}</p>
      <div className="flex flex-wrap items-center justify-center gap-x-14 gap-y-8 text-12">
        <span className="border-2 border-solid border-black px-10 py-2 site-hazard">
          <span className="bg-gold px-6 font-bold">{homepage.underConstruction}</span>
        </span>
        <span className="text-site-grey">Last updated: {homepage.lastUpdated}</span>
      </div>
    </header>
  );
}
