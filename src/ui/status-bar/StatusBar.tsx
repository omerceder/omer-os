import type { ComponentPropsWithRef, ReactElement } from 'react';
import { cn } from '@/lib/cn';

export type StatusBarProps = ComponentPropsWithRef<'div'>;

/** Bottom status strip of a window. Defaults to the browser's (3px gap, 3px top padding, 12px). */
export function StatusBar({ className, ...rest }: StatusBarProps): ReactElement {
  return <div className={cn('flex gap-3 pt-3 text-12', className)} {...rest} />;
}
