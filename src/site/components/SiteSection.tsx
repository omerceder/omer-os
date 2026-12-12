import { useId, type ReactElement, type ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { useSite } from '../siteContext';
import { boxClasses } from './boxClasses';
import { StarBullet } from './StarBullet';

export interface SiteSectionProps {
  /** Element id, so bookmarks and links can scroll to it. */
  id?: string;
  heading: string;
  children: ReactNode;
}

/** A homepage section: starred serif heading, rainbow rule, then the content. */
export function SiteSection({ id, heading, children }: SiteSectionProps): ReactElement {
  const { isCompact } = useSite();
  const headingId = useId();
  return (
    // Focusable from script only, so jumping to a section also moves keyboard focus there.
    <section
      id={id}
      aria-labelledby={headingId}
      tabIndex={-1}
      className={cn(boxClasses(isCompact), 'outline-none')}
    >
      <h2
        id={headingId}
        className="m-0 mb-4 flex items-center gap-10 font-serif text-30 leading-[1.2] text-navy"
      >
        <StarBullet />
        {heading}
      </h2>
      <div aria-hidden="true" className="mb-16 h-6 site-rainbow" />
      {children}
    </section>
  );
}
