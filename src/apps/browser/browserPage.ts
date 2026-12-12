import type { Route } from '@/app/router/routes';
import { addressForRoute } from '@/app/router/routes';
import { homepage, projects } from '@/content/content';

export interface BrowserPage {
  /** Shown in the title bar: "<title> — StarSurfer Navigator". */
  title: string;
  /** The fake address in the Location bar. */
  address: string;
}

/** What StarSurfer shows for a route. */
export function browserPageFor(route: Route): BrowserPage {
  const address = addressForRoute(route);
  if (route.name === 'project') {
    const project = projects.find((candidate) => candidate.slug === route.slug);
    return { title: project?.name ?? route.slug, address };
  }
  return { title: homepage.pageTitle, address };
}
