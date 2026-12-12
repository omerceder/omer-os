import type { ComponentPropsWithRef, ReactElement } from 'react';
import { cn } from '@/lib/cn';
import { buttonClasses, type ButtonLookOptions } from './buttonClasses';

export interface LinkButtonProps extends ComponentPropsWithRef<'a'>, ButtonLookOptions {
  /** Opens in a new tab with `rel="noopener noreferrer"`. */
  isExternal?: boolean;
}

/** A link that looks like a push button (bookmark bar, "Source on GitHub"). */
export function LinkButton({
  isPressed,
  isDefault,
  isExternal = false,
  className,
  children,
  ...rest
}: LinkButtonProps): ReactElement {
  return (
    <a
      className={cn(
        buttonClasses({ isPressed, isDefault }),
        'inline-flex items-center text-black no-underline hover:text-black',
        className,
      )}
      {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...rest}
    >
      {children}
    </a>
  );
}
