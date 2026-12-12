import type { Project } from '@/content/types';
import { caseStudyPath, sectionAnchor } from '../anchors';
import type { RowLink } from '../components/LinkRow';

/**
 * Demo, source and case-study links of a project card. `long` labels are the featured card's.
 * Without a demo, "Demo »" points back at the projects section; without public source, there
 * is no source link.
 */
export function projectLinks(project: Project, labels: 'long' | 'short'): RowLink[] {
  const isLong = labels === 'long';
  const links: RowLink[] = [
    {
      label: isLong ? 'Live demo »' : 'Demo »',
      href: project.demoUrl ?? `#${sectionAnchor('projects')}`,
      isExternal: project.demoUrl !== undefined,
    },
  ];
  if (project.sourceUrl) {
    links.push({
      label: isLong ? 'Source code »' : 'Source »',
      href: project.sourceUrl,
      isExternal: true,
    });
  }
  if (project.caseStudy) {
    links.push({ label: 'Case study »', href: caseStudyPath(project.slug), isExternal: false });
  }
  return links;
}
