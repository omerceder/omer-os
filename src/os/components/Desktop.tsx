import { useCallback, useId, useRef, useState, type PointerEvent, type ReactElement } from 'react';
import { useIsMobile } from '@/hooks/useMediaQuery';
import { ShellCommandContext } from '../shellCommand';
import type { ShellAction, ShellCommand } from '../types';
import { useWindowManagerActions, useWindowManagerState } from '../window-manager/useWindowManager';
import { DesktopIcons } from './DesktopIcons';
import { StartMenu } from './StartMenu';
import { Taskbar } from './Taskbar';
import { Window } from './Window';
import { useAppCatalog } from '../appCatalog';

export interface StartMenuState {
  isOpen: boolean;
  /** Which submenu is expanded when the menu first renders. */
  submenuId: string | null;
}

export interface DesktopProps {
  /** Lets a test page or a later "tour" open the Start menu at start. */
  initialStartMenu?: StartMenuState;
  /** Start-menu commands that leave the desktop: Shut Down, Screen Saver. */
  onCommand?: (command: ShellCommand) => void;
}

const CLOSED_START_MENU: StartMenuState = { isOpen: false, submenuId: null };

/** The whole OS screen: wallpaper, icons, windows, Start menu and taskbar. */
export function Desktop({
  initialStartMenu = CLOSED_START_MENU,
  onCommand,
}: DesktopProps): ReactElement {
  const isMobile = useIsMobile();
  const { apps } = useAppCatalog();
  const { windows, focusedId } = useWindowManagerState();
  const actions = useWindowManagerActions();
  const [startMenu, setStartMenu] = useState(initialStartMenu);
  const [selectedIconId, setSelectedIconId] = useState<string | null>(null);
  const startMenuId = useId();
  const startButtonRef = useRef<HTMLButtonElement>(null);
  const startAreaRef = useRef<HTMLDivElement>(null);

  const runCommand = useCallback(
    (command: ShellCommand) => {
      onCommand?.(command);
    },
    [onCommand],
  );

  const closeStart = useCallback(() => {
    setStartMenu(CLOSED_START_MENU);
  }, []);

  const handleSelectIcon = useCallback((id: string) => {
    setSelectedIconId(id);
    setStartMenu(CLOSED_START_MENU);
  }, []);

  function handleStartClose(restoreFocus: boolean): void {
    closeStart();
    if (restoreFocus) startButtonRef.current?.focus();
  }

  function handleChoose(action: ShellAction): void {
    closeStart();
    setSelectedIconId(null);
    if (action.kind === 'open') actions.open(action.app);
    else if (action.kind === 'link') window.open(action.href, '_blank', 'noopener,noreferrer');
    else runCommand(action.command);
  }

  // A press anywhere outside the menu and its button closes the menu, as in Windows.
  function handlePointerDown(event: PointerEvent<HTMLDivElement>): void {
    if (!startMenu.isOpen || !(event.target instanceof Node)) return;
    if (startAreaRef.current?.contains(event.target)) return;
    if (startButtonRef.current?.contains(event.target)) return;
    closeStart();
  }

  return (
    <div
      onPointerDown={handlePointerDown}
      className="relative h-full w-full overflow-clip bg-desktop font-ui text-13 text-black select-none"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0"
        onPointerDown={() => {
          setSelectedIconId(null);
        }}
      />
      <DesktopIcons selectedId={selectedIconId} isMobile={isMobile} onSelect={handleSelectIcon} />
      <ShellCommandContext value={runCommand}>
        {windows.map((appWindow) => (
          <Window
            key={appWindow.id}
            appWindow={appWindow}
            app={apps[appWindow.id]}
            isFocused={focusedId === appWindow.id}
            isMobile={isMobile}
          />
        ))}
      </ShellCommandContext>
      <div ref={startAreaRef}>
        {startMenu.isOpen && (
          <StartMenu
            id={startMenuId}
            isMobile={isMobile}
            initialSubmenuId={startMenu.submenuId}
            onChoose={handleChoose}
            onClose={handleStartClose}
          />
        )}
      </div>
      <Taskbar
        isStartOpen={startMenu.isOpen}
        isMobile={isMobile}
        startMenuId={startMenuId}
        startButtonRef={startButtonRef}
        onToggleStart={() => {
          setStartMenu((current) =>
            current.isOpen ? CLOSED_START_MENU : { isOpen: true, submenuId: null },
          );
        }}
        onCloseStart={closeStart}
      />
    </div>
  );
}
