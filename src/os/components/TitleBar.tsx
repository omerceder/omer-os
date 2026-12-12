import type { ReactElement } from 'react';
import { cn } from '@/lib/cn';
import { PixelIcon, type IconKind } from '@/ui';
import type { WindowDragHandlers } from '../window-manager/useWindowDrag';
import { TitleBarButton } from './TitleBarButton';

export interface TitleBarProps {
  /** Element id, so the window can be labelled by its title. */
  titleId: string;
  title: string;
  icon: IconKind;
  isActive: boolean;
  /** Shows the move cursor; false when maximised or on a phone. */
  isMovable: boolean;
  canMinimize: boolean;
  canMaximize: boolean;
  dragHandlers: WindowDragHandlers;
  onMinimize: () => void;
  onToggleMaximize: () => void;
  onClose: () => void;
}

/** Window title bar: drag handle, title and caption buttons. */
export function TitleBar({
  titleId,
  title,
  icon,
  isActive,
  isMovable,
  canMinimize,
  canMaximize,
  dragHandlers,
  onMinimize,
  onToggleMaximize,
  onClose,
}: TitleBarProps): ReactElement {
  return (
    // A pointer-only drag handle: keyboard users have the caption buttons for the same actions.
    <div
      role="presentation"
      {...dragHandlers}
      onDoubleClick={canMaximize ? onToggleMaximize : undefined}
      className={cn(
        'flex h-26 shrink-0 touch-none items-center gap-6 pr-3 pl-5',
        isActive ? 'title-bar-active' : 'title-bar-inactive',
        isMovable ? 'cursor-move' : 'cursor-default',
      )}
    >
      <PixelIcon kind={icon} size={16} />
      <h2 id={titleId} className="m-0 min-w-0 grow truncate font-pixel text-15 font-semibold">
        {title}
      </h2>
      {canMinimize && (
        <TitleBarButton glyph="minimize" label={`Minimize ${title}`} onClick={onMinimize} />
      )}
      {canMaximize && (
        <TitleBarButton glyph="maximize" label={`Maximize ${title}`} onClick={onToggleMaximize} />
      )}
      <TitleBarButton glyph="close" label={`Close ${title}`} onClick={onClose} className="ml-2" />
    </div>
  );
}
