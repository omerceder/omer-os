import { memo, useCallback, type ReactElement } from 'react';
import { cn } from '@/lib/cn';
import { useAppCatalog } from '../appCatalog';
import type { DesktopIconDefinition } from '../types';
import { useWindowManagerActions } from '../window-manager/useWindowManager';
import { DesktopIcon } from './DesktopIcon';

export interface DesktopIconsProps {
  selectedId: string | null;
  isMobile: boolean;
  onSelect: (id: string) => void;
}

/**
 * Icon column on desktop, 4-column grid on phones. Memoised:
 * its props don't change while a window is dragged, so the drag doesn't re-render the icons.
 */
export const DesktopIcons = memo(function DesktopIcons({
  selectedId,
  isMobile,
  onSelect,
}: DesktopIconsProps): ReactElement {
  const { desktopIcons } = useAppCatalog();
  const { open } = useWindowManagerActions();
  const handleOpen = useCallback(
    (icon: DesktopIconDefinition) => {
      if (icon.action.kind === 'open') open(icon.action.app);
    },
    [open],
  );

  return (
    <nav
      aria-label="Desktop icons"
      className={cn(
        'absolute left-12 z-(--z-desktop-icons) justify-items-center',
        isMobile
          ? 'top-16 grid w-[calc(100%-24px)] grid-cols-4 gap-x-4 gap-y-14'
          : 'top-10 flex w-92 flex-col gap-8',
      )}
    >
      {desktopIcons.map((icon) => (
        <DesktopIcon
          key={icon.id}
          icon={icon}
          isSelected={selectedId === icon.id}
          isMobile={isMobile}
          onSelect={onSelect}
          onOpen={handleOpen}
        />
      ))}
    </nav>
  );
});
