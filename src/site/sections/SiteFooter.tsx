import type { ReactElement } from 'react';
import { homepage, siteLabels } from '@/content/content';
import type { BadgeLook } from '@/content/types';
import { cn } from '@/lib/cn';
import { TOP_ANCHOR } from '../anchors';

const BADGE_CLASS: Readonly<Record<BadgeLook, { badge: string; second: string }>> = {
  navy: {
    badge: 'border-2 border-solid border-site-yellow bg-navy text-white',
    second: 'text-site-yellow',
  },
  black: {
    badge: 'border-2 border-solid border-shade bg-black text-white',
    second: 'text-site-cyan',
  },
  white: { badge: 'border-2 border-solid border-black bg-white text-navy', second: 'text-black' },
  maroon: {
    badge: 'border-2 border-solid border-white bg-site-maroon text-white',
    second: 'text-gold',
  },
  lime: { badge: 'border-2 border-solid border-black bg-site-lime text-black', second: '' },
  grey: { badge: 'bg-face text-black bevel-raised', second: '' },
  coral: {
    badge: 'border-2 border-solid border-black bg-site-coral text-white',
    second: 'text-site-yellow',
  },
};

const COUNTER_DIGITS = 6;

/** 88×31 badges, the visitor counter and the credits. */
export function SiteFooter(): ReactElement {
  const count = String(homepage.visitorCount);
  const digits = count.padStart(COUNTER_DIGITS, '0').split('');
  return (
    <footer className="flex flex-col items-center gap-12 px-12 pt-18 pb-8 text-center">
      <ul aria-label="Badges" className="m-0 flex list-none flex-wrap justify-center gap-8 p-0">
        {homepage.badges.map(({ lines, look, href }) => {
          const className = cn(
            'box-border flex h-39 w-110 flex-col items-center justify-center font-pixel text-11 leading-[1.1] font-bold',
            BADGE_CLASS[look].badge,
          );
          const text = (
            <>
              <span>{lines[0]}</span>
              <span className={BADGE_CLASS[look].second || undefined}>{lines[1]}</span>
            </>
          );
          return (
            <li key={lines.join(' ')}>
              {href ? (
                <a href={href} className={cn(className, 'no-underline focus-dotted')}>
                  {text}
                </a>
              ) : (
                <span className={className}>{text}</span>
              )}
            </li>
          );
        })}
      </ul>
      <div className="flex flex-wrap items-center justify-center gap-8 text-13">
        <span>{homepage.visitorLabel}</span>
        <span
          role="img"
          aria-label={count}
          className="inline-flex gap-2 border-2 border-solid border-shade bg-black p-3"
        >
          {digits.map((digit, index) => (
            <span
              // A fixed-length row of digits: the position is the identity.
              key={index}
              aria-hidden="true"
              className="flex h-26 w-18 items-center justify-center bg-site-counter font-terminal text-24 text-site-lime"
            >
              {digit}
            </span>
          ))}
        </span>
      </div>
      <p className="m-0 text-12 leading-[1.7] text-site-ink">
        {homepage.credit}
        <br />
        {homepage.bestViewed} <a href={`#${TOP_ANCHOR}`}>{siteLabels.backToTop}</a>
      </p>
    </footer>
  );
}
