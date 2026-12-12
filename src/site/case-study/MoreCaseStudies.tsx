import type { ReactElement } from 'react';
import type { Project } from '@/content/types';
import { caseStudyPath, sectionAnchor } from '../anchors';
import { LinkRow, type RowLink } from '../components/LinkRow';

export interface MoreCaseStudiesProps {
  previous: Project | null;
  next: Project | null;
}

/** "« Previous case study | All projects | Next case study »" */
export function MoreCaseStudies({ previous, next }: MoreCaseStudiesProps): ReactElement {
  const links: RowLink[] = [];
  if (previous) {
    links.push({
      label: `« ${previous.name}`,
      href: caseStudyPath(previous.slug),
      isExternal: false,
    });
  }
  links.push({
    label: 'All my projects',
    href: `/#${sectionAnchor('projects')}`,
    isExternal: false,
  });
  if (next)
    links.push({ label: `${next.name} »`, href: caseStudyPath(next.slug), isExternal: false });

  return (
    <nav
      aria-label="More case studies"
      className="flex justify-center border-3 border-outset border-site-webring-edge bg-navy p-12 text-13"
    >
      <LinkRow links={links} className="text-white [&_a]:text-white [&_a:hover]:text-white" />
    </nav>
  );
}
