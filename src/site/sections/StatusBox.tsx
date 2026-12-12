import type { ReactElement } from 'react';
import { homepage } from '@/content/content';

/** The green-on-black "available for hire" terminal box. */
export function StatusBox(): ReactElement {
  return (
    <div className="flex items-center gap-10 border-3 border-ridge border-shade bg-black p-12 font-terminal text-20 leading-[1.1] text-site-lime">
      <span aria-hidden="true" className="size-10 shrink-0 rounded-full bg-site-lime site-led" />
      <span>
        {homepage.status} <span className="animate-site-blink">_</span>
      </span>
    </div>
  );
}
