import type { ReactElement } from 'react';
import { siteLabels } from '@/content/content';
import type { CaseStudy, Project } from '@/content/types';
import { PixelIcon } from '@/ui';
import { cn } from '@/lib/cn';
import { sectionAnchor } from '../anchors';
import { boxClasses } from '../components/boxClasses';
import { siteButtonClasses } from '../components/siteButtonClasses';

export interface CaseStudySidebarProps {
  project: Project;
  caseStudy: CaseStudy;
}

const BOX_CLASSES = cn(boxClasses(true), 'flex flex-col gap-10');
const BOX_HEADING_CLASSES = 'm-0 text-center font-serif text-20 font-bold text-site-maroon';

/** "~ Properties ~" (role, timeline, team, type, year) and the project's links. */
export function CaseStudySidebar({ project, caseStudy }: CaseStudySidebarProps): ReactElement {
  const labels = siteLabels.caseStudy;
  const properties = [
    { label: siteLabels.project.role, value: project.role },
    { label: labels.timeline, value: caseStudy.timeline },
    { label: labels.team, value: caseStudy.team },
    { label: labels.type, value: caseStudy.type },
    { label: siteLabels.project.year, value: project.year },
  ].filter((property) => property.value !== '');

  return (
    <div className="flex min-w-0 flex-[1_1_180px] flex-col gap-16">
      <div className={BOX_CLASSES}>
        <h2 className={BOX_HEADING_CLASSES}>{labels.propertiesHeading}</h2>
        {/* Label above value: the sidebar is too narrow for two columns. */}
        <dl className="m-0 flex flex-col gap-6 text-13">
          {properties.map((property) => (
            <div key={property.label}>
              <dt className="font-bold">{property.label}</dt>
              <dd className="m-0">{property.value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className={BOX_CLASSES}>
        <h2 className={BOX_HEADING_CLASSES}>{labels.linksHeading}</h2>
        {project.demoUrl && (
          <a
            href={project.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`${siteButtonClasses(false)} px-14`}
          >
            <PixelIcon kind="star" size={16} />
            {labels.liveDemo}
          </a>
        )}
        <a
          href={project.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`${siteButtonClasses(false)} px-14`}
        >
          <PixelIcon kind="terminal" size={16} />
          {labels.sourceCode}
        </a>
        <a href={`/#${sectionAnchor('projects')}`} className={`${siteButtonClasses(true)} px-14`}>
          <PixelIcon kind="back" size={16} />
          {labels.backToProjects}
        </a>
      </div>
    </div>
  );
}
