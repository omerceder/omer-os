import type { ReactElement } from 'react';
import { OS_EDITION, OS_NAME } from './osName';
import { OsLogo } from '@/ui';

/** The night-sky banner with stars, the logo and the product name. Decorative. */
export function AboutBanner(): ReactElement {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-96 shrink-0 items-center gap-16 overflow-hidden px-18 bevel-field about-banner"
    >
      <svg
        width="430"
        height="96"
        viewBox="0 0 215 48"
        shapeRendering="crispEdges"
        className="absolute inset-0"
      >
        <path
          d="M150 8h1v1h-1z M190 30h1v1h-1z M170 40h1v1h-1z M205 12h1v1h-1z M130 36h1v1h-1z M182 6h1v1h-1z M120 10h1v1h-1z"
          fill="#ffffff"
        />
        <path d="M196 20h1v3h-1z M195 21h3v1h-3z" fill="#ffe9a8" />
      </svg>
      <OsLogo size={56} className="relative shrink-0" />
      <span className="relative flex flex-col">
        <span className="font-pixel text-34 leading-none font-bold text-white text-shadow-[2px_2px_0_var(--color-black)]">
          {OS_NAME}
        </span>
        <span className="font-terminal text-22 leading-[1.1] text-about-gold">{OS_EDITION}</span>
      </span>
    </div>
  );
}
