import { homepage } from '@/content/content';
import type { HomeSectionId } from '@/content/types';

/** Element id of a homepage section, e.g. `hp-projects`. */
export function sectionAnchor(section: HomeSectionId): string {
  return `hp-${section}`;
}

/** Element id of the top of a page ("Back to top ▲"). */
export const TOP_ANCHOR = 'hp-top';

/** The case study's address on the real site. */
export function caseStudyPath(slug: string): string {
  return `/projects/${slug}`;
}

/** A homepage section's heading from the content file. */
export function sectionHeading(section: HomeSectionId): string {
  return homepage.sections.find((candidate) => candidate.id === section)?.heading ?? section;
}
