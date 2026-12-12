/**
 * Test-only page for the visual tests: the window-chrome primitives (menu bar, toolbar,
 * Location bar, status bar, icons) laid out where they sit on the first screen, on their own.
 */
import { StrictMode, type ReactElement } from 'react';
import { createRoot } from 'react-dom/client';
import '@/theme/fonts';
import './fixtures.css';
import {
  Field,
  LinkButton,
  MenuBar,
  PixelIcon,
  StatusBar,
  StatusBarCell,
  Toolbar,
  ToolbarButton,
  type IconKind,
  type MenuBarMenu,
} from '@/ui';

const MENUS: MenuBarMenu[] = [
  { id: 'file', label: 'File', mnemonic: 'F' },
  { id: 'edit', label: 'Edit', mnemonic: 'E' },
  { id: 'view', label: 'View', mnemonic: 'V' },
  { id: 'go', label: 'Go', mnemonic: 'G' },
  { id: 'bookmarks', label: 'Bookmarks', mnemonic: 'B' },
  { id: 'help', label: 'Help', mnemonic: 'H' },
];

const TOOLS: { icon: IconKind; label: string; isDisabled?: boolean }[] = [
  { icon: 'back', label: 'Back' },
  { icon: 'forward', label: 'Forward', isDisabled: true },
  { icon: 'reload', label: 'Reload' },
  { icon: 'home', label: 'Home' },
  { icon: 'search', label: 'Search' },
  { icon: 'print', label: 'Print' },
  { icon: 'stop', label: 'Stop', isDisabled: true },
];

const BOOKMARKS = ['About me', 'My projects', 'Skills', 'Experience', 'Guestbook', 'Cool links'];

/** Desktop icons that are apps (no shortcut arrow), with their slot in the icon column. */
const DESKTOP_ICONS: { kind: IconKind; slot: number }[] = [
  { kind: 'pc', slot: 0 },
  { kind: 'star', slot: 1 },
  { kind: 'mail', slot: 2 },
  { kind: 'doc', slot: 3 },
  { kind: 'trash', slot: 6 },
];

function Fixture(): ReactElement {
  return (
    <div className="relative h-screen w-full overflow-clip bg-desktop font-ui text-13 text-black select-none">
      {DESKTOP_ICONS.map(({ kind, slot }) => (
        // Icon column: nav left 12 + padding 2 + (84 − 32) / 2 (buttons are border-box, 88 wide); top 10 + 4; one slot = 69px.
        <span key={kind} className="absolute" style={{ left: 40, top: 14 + slot * 69 }}>
          <PixelIcon kind={kind} size={32} />
        </span>
      ))}

      <section
        aria-label="Browser fixture"
        className="absolute box-border flex flex-col overflow-clip bg-face p-3 bevel-window"
        style={{ left: 270, top: 18, width: 1120, height: 790 }}
      >
        {/* The title bar is compared with the real window. */}
        <div className="h-26 shrink-0" />
        <div className="flex min-h-0 grow flex-col">
          <MenuBar menus={MENUS} />
          <Toolbar aria-label="Navigation">
            {TOOLS.map((tool) => (
              <ToolbarButton
                key={tool.label}
                icon={tool.icon}
                label={tool.label}
                disabled={tool.isDisabled}
              />
            ))}
          </Toolbar>
          <div className="flex items-center gap-6 px-6 pt-3 pb-4">
            <label htmlFor="fixture-location" className="text-12 font-bold">
              Location:
            </label>
            <Field
              id="fixture-location"
              readOnly
              value="http://home.omer-os.local/~omer/index.html"
              className="grow"
            />
          </div>
          <nav
            aria-label="Bookmarks"
            className="flex shrink-0 [scrollbar-width:none] gap-3 overflow-x-auto px-6 pb-5 whitespace-nowrap"
          >
            {BOOKMARKS.map((bookmark) => (
              <LinkButton key={bookmark} href="#fixture" className="h-22 px-10 text-12">
                {bookmark}
              </LinkButton>
            ))}
          </nav>
          <div className="mx-2 min-h-0 grow overflow-auto bg-page bevel-field" />
          <StatusBar>
            <StatusBarCell className="flex items-center px-6 py-3">
              <PixelIcon kind="lock" size={16} />
            </StatusBarCell>
            <StatusBarCell isFlexible>Document: Done</StatusBarCell>
            <StatusBarCell className="w-120">omer-os.local</StatusBarCell>
          </StatusBar>
        </div>
      </section>
    </div>
  );
}

const root = document.getElementById('root');
if (!root) throw new Error('Missing #root');
createRoot(root).render(
  <StrictMode>
    <Fixture />
  </StrictMode>,
);
