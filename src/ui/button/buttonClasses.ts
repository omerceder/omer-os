import { cn } from '@/lib/cn';

export interface ButtonLookOptions {
  /** Pushed-in look, e.g. a toggle that is on. */
  isPressed?: boolean | undefined;
  /** The dialog's default action: a 1px black frame around the bevel (OK buttons). */
  isDefault?: boolean | undefined;
}

/** The `.tb` look from the design, shared by `<button>`s and link-styled buttons. */
export function buttonClasses({
  isPressed = false,
  isDefault = false,
}: ButtonLookOptions = {}): string {
  return cn(
    'm-0 cursor-pointer border-0 bg-face p-0 text-black font-inherit focus-dotted',
    isPressed ? 'bevel-pressed' : 'bevel-raised active:bevel-pressed',
    isDefault && 'border border-solid border-black',
  );
}
