import type { ReactElement, ReactNode } from 'react';
import { cn } from '@/lib/cn';

export interface ImagePlaceholderProps {
  /** Names the missing picture, e.g. "Project screenshot placeholder". */
  description: string;
  /** Monospace caption inside, e.g. "[ screenshot.png ]". */
  label: string;
  icon: ReactNode;
  className?: string | undefined;
}

/** A grey checkerboard where a photo or screenshot will go. */
export function ImagePlaceholder({
  description,
  label,
  icon,
  className,
}: ImagePlaceholderProps): ReactElement {
  return (
    <div
      role="img"
      aria-label={description}
      className={cn(
        'box-border flex flex-col items-center justify-center gap-6 border-ridge border-face site-placeholder',
        className,
      )}
    >
      {icon}
      <span className="font-terminal text-18 text-site-grey">{label}</span>
    </div>
  );
}
