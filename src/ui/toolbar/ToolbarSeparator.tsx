import type { ReactElement } from 'react';
import { cn } from '@/lib/cn';

export interface ToolbarSeparatorProps {
  className?: string;
}

/** Vertical etched divider. Defaults to the taskbar's (2×28); Mail's is `h-40 mx-4`. */
export function ToolbarSeparator({ className }: ToolbarSeparatorProps): ReactElement {
  return <span aria-hidden="true" className={cn('h-28 w-2 shrink-0 etched-vertical', className)} />;
}
