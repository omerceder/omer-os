import type { ComponentPropsWithRef, ReactElement } from 'react';
import { cn } from '@/lib/cn';
import { buttonClasses, type ButtonLookOptions } from './buttonClasses';

export interface ButtonProps extends ComponentPropsWithRef<'button'>, ButtonLookOptions {}

/**
 * The raised Windows 98 push button. It has no size of its own: every screen sets
 * exact width/height/padding, so pass them in `className` (e.g. `h-32 px-14 text-13`).
 */
export function Button({
  isPressed,
  isDefault,
  className,
  type = 'button',
  ...rest
}: ButtonProps): ReactElement {
  return (
    <button
      type={type}
      aria-pressed={isPressed}
      className={cn(
        buttonClasses({ isPressed, isDefault }),
        'disabled:cursor-default disabled:text-disabled disabled:active:bevel-raised',
        className,
      )}
      {...rest}
    />
  );
}
