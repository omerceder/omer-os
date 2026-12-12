import { Fragment, type ReactElement } from 'react';
import { homepage } from '@/content/content';
import { sectionAnchor, sectionHeading } from '../anchors';
import { SiteSection } from '../components/SiteSection';
import { useSite } from '../siteContext';

/** Links out, the resume, and the Front-End Webring box. */
export function CoolLinksSection(): ReactElement {
  const { openResume } = useSite();
  return (
    <SiteSection id={sectionAnchor('links')} heading={sectionHeading('links')}>
      <ul className="m-0 flex flex-col gap-4 pl-20 font-bold">
        {homepage.coolLinks.map((link) => (
          <li key={link.label}>
            {link.destination.kind === 'resume' ? (
              <button
                type="button"
                className="cursor-pointer border-0 bg-transparent p-0 font-inherit font-bold text-inherit text-link underline focus-dotted hover:text-link-hover"
                onClick={openResume}
              >
                {link.label}
              </button>
            ) : (
              <a href={link.destination.href} target="_blank" rel="noopener noreferrer">
                {link.label}
              </a>
            )}
            {link.note && <span className="font-normal"> {link.note}</span>}
          </li>
        ))}
      </ul>
      <div className="mt-16 flex flex-col items-center gap-6 border-3 border-outset border-site-webring-edge bg-navy p-12 text-center text-white">
        <span className="font-serif text-17">
          {homepage.webring.intro} <b className="text-site-yellow">{homepage.webring.name}</b>
        </span>
        <nav
          aria-label="Webring"
          className="flex flex-wrap justify-center gap-x-12 gap-y-4 text-13 font-bold"
        >
          {homepage.webring.links.map((link, index) => (
            <Fragment key={link.href}>
              {index > 0 && <span aria-hidden="true">|</span>}
              <a href={link.href} className="text-white hover:text-white">
                {link.label}
              </a>
            </Fragment>
          ))}
        </nav>
      </div>
    </SiteSection>
  );
}
