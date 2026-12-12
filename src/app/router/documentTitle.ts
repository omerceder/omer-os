import { osName, projects, SITE_TITLE } from '@/content/content';
import type { Route } from './routes';

/** `document.title` per route. */
export function documentTitleFor(route: Route): string {
  switch (route.name) {
    case 'home':
      return SITE_TITLE;
    case 'project': {
      const project = projects.find((candidate) => candidate.slug === route.slug);
      return `${project?.name ?? route.slug} — ${osName}`;
    }
    case 'notFound':
      return `Fatal exception 404 — ${osName}`;
  }
}
