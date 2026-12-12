import { clsx, type ClassValue } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

/**
 * tailwind-merge needs to know our custom utilities so that, e.g., a caller's
 * `bevel-pressed` replaces a component's default `bevel-raised` instead of both applying,
 * and `text-13` is read as a font size rather than a colour.
 */
const twMerge = extendTailwindMerge<'bevel'>({
  extend: {
    theme: {
      text: ['8', '10', '11', '12', '13', '14', '15', '17', '20', '22', '24', '26', '28', '34'],
    },
    classGroups: {
      bevel: [
        {
          bevel: [
            'raised',
            'pressed',
            'field',
            'status',
            'thin',
            'thin-raised',
            'mine-raised',
            'mine-face',
            'mine-open',
            'mine-sunken',
            'mine-field',
            'paint-well',
            'window',
            'menu',
            'popup',
            'taskbar',
            'splash',
          ],
        },
      ],
    },
  },
});

/** Joins class names and resolves Tailwind conflicts (last one wins). */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
