import type { ComponentPropsWithRef, ReactElement } from 'react';
import { cn } from '@/lib/cn';
import { PixelIcon } from '../pixel-icon/PixelIcon';
import type { IconKind } from '../pixel-icon/icons';
import type { IconSize } from '../pixel-icon/types';

/** `raised`: browser toolbar and Mail's Send. `flat`: Mail's Cut/Copy/Paste… (no bevel). */
export type ToolbarButtonVariant = 'raised' | 'flat';

export interface ToolbarButtonProps extends Omit<ComponentPropsWithRef<'button'>, 'children'> {
  icon: IconKind;
  /** Always the accessible name; shown under the icon when `showLabel` is true. */
  label: string;
  showLabel?: boolean;
  iconSize?: IconSize;
  variant?: ToolbarButtonVariant;
}

const VARIANT_CLASS: Readonly<Record<ToolbarButtonVariant, string>> = {
  raised: 'h-48 w-54 bg-face bevel-raised active:bevel-pressed disabled:active:bevel-raised',
  flat: 'h-50 w-50 bg-transparent',
};

/** Icon-over-label tool button. Size defaults are the browser's (54×48, 11px label). */
export function ToolbarButton({
  icon,
  label,
  showLabel = true,
  iconSize = 24,
  variant = 'raised',
  disabled,
  className,
  type = 'button',
  ...rest
}: ToolbarButtonProps): ReactElement {
  return (
    <button
      type={type}
      aria-label={label}
      disabled={disabled}
      className={cn(
        'm-0 flex cursor-pointer flex-col items-center justify-center gap-2 border-0 p-0 font-inherit text-11 text-black focus-dotted',
        'disabled:cursor-default disabled:text-shade',
        VARIANT_CLASS[variant],
        className,
      )}
      {...rest}
    >
      {/* The design fades a disabled tool's icon to 45%. */}
      <span className={disabled ? 'opacity-45' : undefined}>
        <PixelIcon kind={icon} size={iconSize} />
      </span>
      {showLabel && <span>{label}</span>}
    </button>
  );
}
