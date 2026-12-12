import { useMemo, useRef, useState, type ReactElement } from 'react';
import { pathForRoute, routeForAddress } from '@/app/router/routes';
import { useRouter } from '@/app/router/useRouter';
import { CASE_STUDY_SLUGS } from '@/app/router/caseStudySlugs';
import { osBrand } from '@/content/content';
import { useIsMobile } from '@/hooks/useMediaQuery';
import { useWindowManagerActions } from '@/os/window-manager/useWindowManager';
import { useWindowTitle } from '@/os/window-manager/windowTitle';
import { sectionAnchor, type SiteContextValue } from '@/site';
import { MenuBar, type MenuBarMenu } from '@/ui';
import { Bookmarks } from './Bookmarks';
import { BrowserContent, type BrowserContentHandle } from './BrowserContent';
import { browserPageFor } from './browserPage';
import { BrowserStatusBar } from './BrowserStatusBar';
import { BrowserToolbar } from './BrowserToolbar';
import type { BrowserToolId } from './browserTools';
import { LocationBar } from './LocationBar';

/** Decorative: the browser chrome looks complete, but these menus would have nothing to do. */
const MENUS: readonly MenuBarMenu[] = [
  { id: 'file', label: 'File', mnemonic: 'F' },
  { id: 'edit', label: 'Edit', mnemonic: 'E' },
  { id: 'view', label: 'View', mnemonic: 'V' },
  { id: 'go', label: 'Go', mnemonic: 'G' },
  { id: 'bookmarks', label: 'Bookmarks', mnemonic: 'B' },
  { id: 'help', label: 'Help', mnemonic: 'H' },
];

/** StarSurfer Navigator: browser chrome around the site pages. */
export function BrowserApp(): ReactElement {
  const router = useRouter();
  const { route, navigate } = router;
  const isMobile = useIsMobile();
  const windowActions = useWindowManagerActions();
  const [reloadCount, setReloadCount] = useState(0);
  const contentRef = useRef<BrowserContentHandle>(null);
  const locationRef = useRef<HTMLInputElement>(null);
  const page = browserPageFor(route);
  useWindowTitle(`${page.title} — ${osBrand.browserName}`);

  const site = useMemo<SiteContextValue>(
    () => ({
      isCompact: isMobile,
      openMail: () => {
        windowActions.open('mail');
      },
      openResume: () => {
        windowActions.open('resume');
      },
    }),
    [isMobile, windowActions],
  );

  const enabledTools = new Set<BrowserToolId>(['reload', 'home', 'search', 'print']);
  if (router.canGoBack) enabledTools.add('back');
  if (router.canGoForward) enabledTools.add('forward');

  function handleTool(tool: BrowserToolId): void {
    switch (tool) {
      case 'back':
        router.goBack();
        break;
      case 'forward':
        router.goForward();
        break;
      case 'reload':
        setReloadCount((count) => count + 1);
        break;
      case 'home':
        contentRef.current?.open('/', null);
        break;
      case 'search':
        locationRef.current?.select();
        break;
      case 'print':
        window.print();
        break;
      case 'stop':
        break;
    }
  }

  return (
    <div className="flex min-h-0 grow flex-col">
      {!isMobile && <MenuBar menus={MENUS} />}
      <BrowserToolbar
        isMobile={isMobile}
        enabledTools={enabledTools}
        onTool={handleTool}
        loadKey={`${page.address}#${String(reloadCount)}`}
      />
      <LocationBar
        key={page.address}
        address={page.address}
        inputRef={locationRef}
        onGo={(address) => {
          navigate(pathForRoute(routeForAddress(address, CASE_STUDY_SLUGS)));
        }}
      />
      <Bookmarks
        isMobile={isMobile}
        onSection={(section) => {
          contentRef.current?.open('/', sectionAnchor(section));
        }}
      />
      <BrowserContent
        key={reloadCount}
        ref={contentRef}
        route={route}
        site={site}
        onNavigate={navigate}
      />
      <BrowserStatusBar isMobile={isMobile} />
    </div>
  );
}
