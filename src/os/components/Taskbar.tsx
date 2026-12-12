import { useCallback, type ReactElement, type Ref } from 'react';
import { cn } from '@/lib/cn';
import { useAppCatalog } from '../appCatalog';
import type { AppId } from '../types';
import { useWindowManagerActions, useWindowManagerState } from '../window-manager/useWindowManager';
import { QuickLaunchButton } from './QuickLaunchButton';
import { StartButton } from './StartButton';
import { TaskButton } from './TaskButton';
import { TrayClock } from './TrayClock';

export interface TaskbarProps {
  isStartOpen: boolean;
  isMobile: boolean;
  startMenuId: string;
  onToggleStart: () => void;
  /** Any taskbar action closes the Start menu, as in Windows. */
  onCloseStart: () => void;
  /** Lets the Start menu hand focus back to the Start button. */
  startButtonRef: Ref<HTMLButtonElement>;
}

function QuickLaunchSeparator(): ReactElement {
  return <span aria-hidden="true" className="h-28 w-2 shrink-0 etched-vertical" />;
}

/** Taskbar. */
export function Taskbar({
  isStartOpen,
  isMobile,
  startMenuId,
  onToggleStart,
  onCloseStart,
  startButtonRef,
}: TaskbarProps): ReactElement {
  const { apps, quickLaunch } = useAppCatalog();
  const { windows, focusedId } = useWindowManagerState();
  const actions = useWindowManagerActions();
  const { taskbarClick } = actions;
  // Stable, so memoised task buttons skip re-rendering when another window changes.
  const handleTaskClick = useCallback(
    (id: AppId) => {
      onCloseStart();
      taskbarClick(id);
    },
    [onCloseStart, taskbarClick],
  );

  return (
    <footer
      aria-label="Taskbar"
      className={cn(
        'absolute inset-x-0 bottom-0 z-(--z-taskbar) box-border flex items-center gap-4 bg-face px-3 bevel-taskbar',
        isMobile ? 'h-52' : 'h-40',
      )}
    >
      <StartButton
        ref={startButtonRef}
        isOpen={isStartOpen}
        isMobile={isMobile}
        menuId={startMenuId}
        onToggle={onToggleStart}
      />
      {!isMobile && (
        <>
          <QuickLaunchSeparator />
          <QuickLaunchButton
            icon="desktop"
            label="Show desktop"
            onClick={() => {
              onCloseStart();
              actions.showDesktop();
            }}
          />
          {quickLaunch.map(({ app, icon }) => (
            <QuickLaunchButton
              key={app}
              icon={icon}
              label={`Open ${apps[app].shortTitle}`}
              onClick={() => {
                onCloseStart();
                actions.open(app);
              }}
            />
          ))}
          <QuickLaunchSeparator />
        </>
      )}
      <nav aria-label="Open windows" className="flex min-w-0 grow gap-3 overflow-hidden">
        {windows.map((appWindow) => (
          <TaskButton
            key={appWindow.id}
            app={apps[appWindow.id]}
            isActive={focusedId === appWindow.id && !appWindow.isMinimized}
            isMobile={isMobile}
            onClick={handleTaskClick}
          />
        ))}
      </nav>
      <TrayClock isMobile={isMobile} />
    </footer>
  );
}
