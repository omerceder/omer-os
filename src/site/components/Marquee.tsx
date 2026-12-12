import type { ReactElement } from 'react';
import type { MarqueeItem, MarqueeTone } from '@/content/types';

const TONE_CLASS: Readonly<Record<MarqueeTone, string>> = {
  yellow: 'text-site-yellow',
  lime: 'text-site-lime',
  cyan: 'text-site-cyan',
};

export interface MarqueeProps {
  items: readonly MarqueeItem[];
}

function MarqueeText({ items }: MarqueeProps): ReactElement {
  return (
    <>
      {items.map((item, index) => (
        <span key={item.text}>
          {index > 0 && ' '}
          <span className={TONE_CLASS[item.tone]}>{item.text}</span>
        </span>
      ))}
    </>
  );
}

/**
 * Scrolling news ticker. The text is doubled and slid by half its width, so the loop is seamless;
 * the copy is hidden from screen readers, and reduced motion stops the scroll.
 */
export function Marquee({ items }: MarqueeProps): ReactElement {
  return (
    <div
      role="marquee"
      aria-label="Site news"
      className="flex h-32 items-center overflow-hidden border-2 border-solid border-shade bg-black"
    >
      <div className="flex shrink-0 animate-marquee font-terminal text-22 leading-none whitespace-nowrap">
        <span className="pr-40">
          <MarqueeText items={items} />
        </span>
        <span aria-hidden="true" className="pr-40">
          <MarqueeText items={items} />
        </span>
      </div>
    </div>
  );
}
