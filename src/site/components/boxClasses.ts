import { cn } from '@/lib/cn';

/** The cream panel with a ridged grey frame that holds every homepage block. */
export function boxClasses(isCompact: boolean): string {
  return cn(
    'border-6 border-ridge border-face bg-site-paper',
    isCompact ? 'px-12 py-14' : 'px-20 py-18',
  );
}
