import type { ComponentPropsWithRef, ReactElement } from 'react';
import { cn } from '@/lib/cn';

export interface ToolbarProps extends ComponentPropsWithRef<'div'> {
  /** Names the toolbar for screen readers, e.g. "Navigation". */
  'aria-label': string;
}

/** A row of tool buttons under an etched line (browser, Mail). */
export function Toolbar({ className, ...rest }: ToolbarProps): ReactElement {
  return (
    <div
      role="toolbar"
      className={cn('flex items-center gap-2 px-4 py-3 etched-top', className)}
      {...rest}
    />
  );
}
