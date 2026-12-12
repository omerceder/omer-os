import type { ComponentPropsWithRef, ReactElement } from 'react';
import { cn } from '@/lib/cn';

export type FieldProps = ComponentPropsWithRef<'input'>;

/**
 * The sunken white text box (Location bar, Run, Mail). Defaults match the Location bar:
 * 24px tall including padding, 6px side padding, 13px text. Label it with a `<label htmlFor>`.
 */
export function Field({ className, type = 'text', ...rest }: FieldProps): ReactElement {
  return (
    <input
      type={type}
      className={cn(
        'box-border h-24 min-w-0 border-0 bg-white px-6 font-inherit text-13 bevel-field focus-dotted',
        className,
      )}
      {...rest}
    />
  );
}
