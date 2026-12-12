import {
  useCallback,
  useEffect,
  useEffectEvent,
  useImperativeHandle,
  useLayoutEffect,
  useRef,
  type ReactElement,
  type Ref,
} from 'react';
import type { Route } from '@/app/router/routes';
import { CaseStudyPage, HomePage, sectionAnchor, SiteContext, type SiteContextValue } from '@/site';

/**
 * What the browser chrome can ask of the page area. Kept this small on purpose:
 * the fake pages could later be replaced by a real `<iframe>` behind the same interface.
 */
export interface BrowserContentHandle {
  /**
   * Shows a site address and scrolls to an element id on it (`hp-projects`), or to the top when
   * the anchor is null. The current page just scrolls.
   */
  open: (path: string, anchor: string | null) => void;
}

export interface BrowserContentProps {
  route: Route;
  site: SiteContextValue;
  /** A link inside the page to another of the site's addresses. */
  onNavigate: (path: string) => void;
  ref: Ref<BrowserContentHandle>;
}

/** The page well: renders the site page for the route and handles its in-page links. */
export function BrowserContent({
  route,
  site,
  onNavigate,
  ref,
}: BrowserContentProps): ReactElement {
  const wellRef = useRef<HTMLDivElement>(null);
  const previousRouteRef = useRef<Route | null>(null);
  const pendingAnchorRef = useRef<string | null>(null);

  const open = useCallback(
    (path: string, anchor: string | null): void => {
      if (path === window.location.pathname) {
        if (wellRef.current) scrollWellTo(wellRef.current, anchor);
        return;
      }
      pendingAnchorRef.current = anchor;
      onNavigate(path);
    },
    [onNavigate],
  );

  useImperativeHandle(ref, () => ({ open }), [open]);
  // The click listener below is attached once and always follows links with the latest `open`.
  const followLink = useEffectEvent(open);

  // A new page starts at the top, except: a link asked for a section, or Back from a case study
  // returns to the projects.
  useLayoutEffect(() => {
    const previous = previousRouteRef.current;
    previousRouteRef.current = route;
    if (previous === null) return;
    const cameBackFromCaseStudy = previous.name === 'project' && route.name === 'home';
    const anchor =
      pendingAnchorRef.current ?? (cameBackFromCaseStudy ? sectionAnchor('projects') : null);
    pendingAnchorRef.current = null;
    if (wellRef.current) scrollWellTo(wellRef.current, anchor);
  }, [route]);

  // Page links are plain anchors; the well catches them so they stay inside StarSurfer.
  useEffect(() => {
    const well = wellRef.current;
    if (!well) return;
    function handleClick(event: MouseEvent): void {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey) return;
      const link = event.target instanceof Element ? event.target.closest('a') : null;
      if (!link || link.target === '_blank' || !link.hasAttribute('href')) return;
      const url = new URL(link.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      event.preventDefault();
      followLink(url.pathname, url.hash.slice(1) || null);
    }
    well.addEventListener('click', handleClick);
    return () => {
      well.removeEventListener('click', handleClick);
    };
  }, []);

  return (
    <div ref={wellRef} className="mx-2 min-h-0 grow overflow-auto bg-page bevel-field select-text">
      <SiteContext value={site}>
        {route.name === 'project' ? <CaseStudyPage slug={route.slug} /> : <HomePage />}
      </SiteContext>
    </div>
  );
}

/**
 * Scrolls the well so the element with id `anchor` sits at its top (or to the top for null).
 * Unlike `scrollIntoView`, this never scrolls the desktop or other ancestors.
 */
function scrollWellTo(well: HTMLElement, anchor: string | null): void {
  const target = anchor === null ? null : well.querySelector<HTMLElement>(`#${CSS.escape(anchor)}`);
  if (!target) {
    well.scrollTop = 0;
    return;
  }
  well.scrollTop += target.getBoundingClientRect().top - well.getBoundingClientRect().top;
  // Sections are focusable from script, so keyboard users land where they jumped.
  if (target.tabIndex === -1) target.focus({ preventScroll: true });
}
