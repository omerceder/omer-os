/**
 * Real URLs ↔ routes ↔ the browser's fake addresses. Pure, so the Location bar
 * and the Run dialog can reuse the same rules.
 */
export type Route = { name: 'home' } | { name: 'project'; slug: string } | { name: 'notFound' };

export const HOME_ROUTE: Route = { name: 'home' };

const FAKE_ORIGIN = 'http://home.omer-os.local';
const FAKE_HOME_PATH = '/~omer/';

/** `/`, `/index.html` and `/projects/<slug>` for a project with a case study; anything else is 404. */
export function matchRoute(pathname: string, caseStudySlugs: readonly string[]): Route {
  const path = pathname.replace(/\/+$/, '') || '/';
  if (path === '/' || path === '/index.html') return HOME_ROUTE;
  const slug = /^\/projects\/([\w-]+)$/.exec(path)?.[1];
  if (slug !== undefined && caseStudySlugs.includes(slug)) return { name: 'project', slug };
  return { name: 'notFound' };
}

/** The real path for a route (what goes in the address bar of the visitor's own browser). */
export function pathForRoute(route: Route): string {
  switch (route.name) {
    case 'home':
      return '/';
    case 'project':
      return `/projects/${route.slug}`;
    case 'notFound':
      return '/404';
  }
}

/** What StarSurfer's Location bar shows for a route. */
export function addressForRoute(route: Route): string {
  switch (route.name) {
    case 'home':
      return `${FAKE_ORIGIN}${FAKE_HOME_PATH}index.html`;
    case 'project':
      return `${FAKE_ORIGIN}${FAKE_HOME_PATH}projects/${route.slug}.html`;
    case 'notFound':
      return `${FAKE_ORIGIN}${FAKE_HOME_PATH}404.html`;
  }
}

/**
 * Reads an address typed into the Location bar or Run dialog. Accepts the fake addresses
 * (with or without `http://`, `index.html` or `.html`) and plain site paths; anything else is 404.
 */
export function routeForAddress(address: string, caseStudySlugs: readonly string[]): Route {
  const text = address.trim().toLowerCase();
  const withoutProtocol = text.replace(/^https?:\/\//, '');
  if (withoutProtocol.startsWith('/')) return matchRoute(withoutProtocol, caseStudySlugs);

  const host = 'home.omer-os.local';
  if (!withoutProtocol.startsWith(host)) return { name: 'notFound' };
  const path = withoutProtocol.slice(host.length) || '/';
  if (path === '/' || path === '/~omer' || path === FAKE_HOME_PATH) return HOME_ROUTE;
  const sitePath = path.replace(/^\/~omer/, '').replace(/\.html$/, '');
  return matchRoute(sitePath === '/index' ? '/' : sitePath, caseStudySlugs);
}
