import type { ReactElement } from 'react';
import { homepage } from '@/content/content';
import type { HomeSectionId } from '@/content/types';
import { cn } from '@/lib/cn';
import { LinkButton } from '@/ui';
import { sectionAnchor } from '@/site';

export interface BookmarksProps {
  isMobile: boolean;
  onSection: (section: HomeSectionId) => void;
}

/** The "Directory" buttons that jump to homepage sections. */
export function Bookmarks({ isMobile, onSection }: BookmarksProps): ReactElement {
  return (
    <nav
      aria-label="Bookmarks"
      className="flex shrink-0 scrollbar-none gap-3 overflow-x-auto px-6 pb-5 whitespace-nowrap"
    >
      {homepage.sections.map((section) => (
        <LinkButton
          key={section.id}
          href={`#${sectionAnchor(section.id)}`}
          className={cn('px-10 text-12', isMobile ? 'h-36' : 'h-22')}
          onClick={(event) => {
            event.preventDefault();
            onSection(section.id);
          }}
        >
          {section.navLabel}
        </LinkButton>
      ))}
    </nav>
  );
}
