import type { ReactElement, ReactNode } from 'react';
import { homepage } from '@/content/content';
import { sectionAnchor } from '../anchors';
import { useSite } from '../siteContext';

const ITEM_CLASSES =
  'box-border flex min-h-40 flex-[1_1_140px] cursor-pointer items-center gap-8 bg-face px-12 font-serif text-17 font-bold text-navy no-underline bevel-raised focus-dotted hover:text-navy active:bevel-pressed';

function Chevron(): ReactNode {
  return (
    <span aria-hidden="true" className="text-site-orange">
      »
    </span>
  );
}

/** "~ Navigate ~": big buttons to each section, plus the resume. */
export function NavigateBox(): ReactElement {
  const { openResume } = useSite();
  const links = homepage.sections.map((section) => (
    <a key={section.id} href={`#${sectionAnchor(section.id)}`} className={ITEM_CLASSES}>
      <Chevron />
      {section.navLabel}
    </a>
  ));
  // The resume button sits between Experience and Guestbook.
  const resumeIndex = homepage.sections.findIndex((section) => section.id === 'guestbook');
  links.splice(
    resumeIndex,
    0,
    <button
      key="resume"
      type="button"
      className={`${ITEM_CLASSES} border-0 text-left`}
      onClick={openResume}
    >
      <Chevron />
      {homepage.resumeNavLabel}
    </button>,
  );

  return (
    <nav
      aria-label="Homepage sections"
      className="flex flex-col gap-10 border-6 border-ridge border-face bg-site-paper px-12 py-14"
    >
      <span className="text-center font-serif text-20 font-bold text-site-maroon">
        {homepage.navigateHeading}
      </span>
      <div className="flex flex-wrap gap-6">{links}</div>
    </nav>
  );
}
