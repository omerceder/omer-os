import { memo, type ReactElement } from 'react';
import { cn } from '@/lib/cn';
import { PixelIcon } from '@/ui';
import type { AppDefinition, AppId } from '../types';

export interface TaskButtonProps {
  app: AppDefinition;
  /** Focused and visible: pushed in, dithered and bold. */
  isActive: boolean;
  isMobile: boolean;
  onClick: (id: AppId) => void;
}

/** One taskbar button per open window. Icon-only on phones. */
export const TaskButton = memo(function TaskButton({
  app,
  isActive,
  isMobile,
  onClick,
}: TaskButtonProps): ReactElement {
  return (
    <button
      type="button"
      aria-label={app.shortTitle}
      aria-pressed={isActive}
      onClick={() => {
        onClick(app.id);
      }}
      className={cn(
        'flex min-w-0 cursor-pointer items-center gap-6 border-0 bg-face px-8 font-inherit text-12 text-black focus-dotted',
        isMobile
          ? 'h-44 shrink-0 grow-0 basis-44 justify-center'
          : 'h-32 shrink grow-0 basis-168 justify-start',
        isActive
          ? 'bg-dither font-bold bevel-pressed'
          : 'font-normal bevel-raised active:bevel-pressed',
      )}
    >
      <PixelIcon kind={app.icon} size={16} />
      {!isMobile && <span className="truncate">{app.shortTitle}</span>}
    </button>
  );
});
