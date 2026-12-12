import { cn } from '@/lib/cn';

/**
 * The homepage's push buttons: 40px tall with an icon and a raised bevel. `isBold` adds the 2px
 * black frame and bold text of the main calls to action (resume, guestbook).
 */
export function siteButtonClasses(isBold: boolean): string {
  return cn(
    'box-border inline-flex min-h-40 cursor-pointer items-center gap-8 bg-face font-page text-13 text-black no-underline bevel-raised focus-dotted hover:text-black active:bevel-pressed',
    isBold ? 'border-2 border-solid border-black font-bold' : 'border-0',
  );
}
