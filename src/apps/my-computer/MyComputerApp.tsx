import { useState, type ReactElement } from 'react';
import { computerItems, osName } from '@/content/content';
import { useIsMobile } from '@/hooks/useMediaQuery';
import { useShellCommand } from '@/os/shellCommand';
import { useWindowManagerActions } from '@/os/window-manager/useWindowManager';
import { MenuBar, PixelIcon, StatusBar, StatusBarCell, type MenuBarMenu } from '@/ui';
import { ComputerItemButton } from './ComputerItemButton';
import { InfoPane } from './InfoPane';

/** My Computer: drives and shortcuts, with a description pane. */
export function MyComputerApp(): ReactElement {
  const { open } = useWindowManagerActions();
  const runCommand = useShellCommand();
  const isMobile = useIsMobile();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selected = computerItems.find((item) => item.id === selectedId) ?? null;

  const menus: readonly MenuBarMenu[] = [
    { id: 'file', label: 'File', mnemonic: 'F' },
    { id: 'edit', label: 'Edit', mnemonic: 'E' },
    { id: 'view', label: 'View', mnemonic: 'V' },
    { id: 'go', label: 'Go', mnemonic: 'G' },
    {
      id: 'help',
      label: 'Help',
      mnemonic: 'H',
      entries: [
        { kind: 'command', id: 'topics', label: 'Help Topics', isDisabled: true },
        { kind: 'separator', id: 'sep' },
        {
          kind: 'command',
          id: 'about',
          label: `About ${osName}`,
          mnemonic: 'A',
          onSelect: () => {
            open('about');
          },
        },
      ],
    },
  ];

  return (
    <div className="flex min-h-0 grow flex-col">
      <MenuBar menus={menus} layout="buttons" />
      <div className="flex items-center gap-8 px-6 pt-2 pb-5 text-12 etched-top">
        <span className="pt-3">Address</span>
        <span className="flex h-24 grow items-center gap-6 bg-white px-6 bevel-field">
          <PixelIcon kind="pc" size={16} />
          My Computer
        </span>
      </div>
      <div className="mx-2 flex min-h-0 grow overflow-auto bg-white bevel-field">
        {!isMobile && (
          <InfoPane
            item={selected}
            onOpenAbout={() => {
              open('about');
            }}
          />
        )}
        <ul
          aria-label="Drives and folders"
          className="m-0 flex min-w-0 grow list-none flex-wrap content-start gap-8 p-12"
        >
          {computerItems.map((item) => (
            <li key={item.id}>
              <ComputerItemButton
                item={item}
                isSelected={item.id === selectedId}
                isMobile={isMobile}
                onSelect={setSelectedId}
                onOpen={(target) => {
                  if (target.opens === 'screenSaver') runCommand('screenSaver');
                  else if (target.opens) open(target.opens);
                  else setSelectedId(target.id);
                }}
              />
            </li>
          ))}
        </ul>
      </div>
      <StatusBar>
        <StatusBarCell isFlexible>{computerItems.length} object(s)</StatusBarCell>
        <StatusBarCell className="w-140">My Computer</StatusBarCell>
      </StatusBar>
    </div>
  );
}
