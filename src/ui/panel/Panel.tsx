import type { ComponentPropsWithRef, ReactElement } from 'react';
import { cn } from '@/lib/cn';

export type PanelVariant = 'raised' | 'sunken' | 'shallow';

const VARIANT_CLASS: Readonly<Record<PanelVariant, string>> = {
  raised: 'bg-face bevel-raised',
  /** Deep two-pixel well: browser page, My Computer, Recycle Bin, text areas. */
  sunken: 'bevel-field',
  /** One-pixel inset: status cells, tray. */
  shallow: 'bevel-status',
};

export interface PanelProps extends ComponentPropsWithRef<'div'> {
  variant: PanelVariant;
}

/** A bevelled box. Background and spacing come from the caller (they differ per window). */
export function Panel({ variant, className, ...rest }: PanelProps): ReactElement {
  return <div className={cn(VARIANT_CLASS[variant], className)} {...rest} />;
}
