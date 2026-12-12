import type { ComponentPropsWithRef, ReactElement } from 'react';
import { cn } from '@/lib/cn';

export interface StatusBarCellProps extends ComponentPropsWithRef<'span'> {
  /** Takes the remaining width (the main message cell). */
  isFlexible?: boolean;
}

/** One sunken cell of a status bar. Fixed widths come from `className` (e.g. `w-120`). */
export function StatusBarCell({
  isFlexible = false,
  className,
  ...rest
}: StatusBarCellProps): ReactElement {
  return (
    <span className={cn('px-8 py-4 bevel-status', isFlexible && 'grow', className)} {...rest} />
  );
}
