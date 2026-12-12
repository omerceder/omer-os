import type { ReactElement } from 'react';
import { siteLabels } from '@/content/content';
import type { Project } from '@/content/types';
import { cn } from '@/lib/cn';
import { sectionAnchor } from '../anchors';
import { boxClasses } from '../components/boxClasses';
import { TagList } from '../components/TagList';
import { useSite } from '../siteContext';
import { MAIN_CONTENT_ID } from '@/lib/skipTarget';

export interface CaseStudyHeaderProps {
  project: Project;
  /** 1-based position among the projects, shown as "CASE STUDY 01". */
  number: number;
}

/** Breadcrumb, kicker, WordArt title, tagline and stack. */
export function CaseStudyHeader({ project, number }: CaseStudyHeaderProps): ReactElement {
  const { isCompact } = useSite();
  return (
    <header className={cn(boxClasses(isCompact), 'flex flex-col items-center gap-8 text-center')}>
      <nav aria-label="Breadcrumb" className="self-start text-12">
        <a href="/">{siteLabels.caseStudy.breadcrumbHome}</a> ›{' '}
        <a href={`/#${sectionAnchor('projects')}`}>{siteLabels.caseStudy.breadcrumbProjects}</a> ›{' '}
        <span aria-current="page">{project.name}</span>
      </nav>
      <p className="m-0 font-terminal text-20 leading-none text-site-maroon">
        ★ {siteLabels.caseStudy.kicker} {String(number).padStart(2, '0')} ★
      </p>
      <h1
        id={MAIN_CONTENT_ID}
        tabIndex={-1}
        className={cn(
          'm-0 w-fit max-w-full site-wordart font-pixel leading-[1.05] font-bold focus-dotted',
          isCompact ? 'text-26' : 'text-44',
        )}
      >
        {project.name}
      </h1>
      <p className="m-0 text-16 font-bold text-navy">{project.tagline}</p>
      <TagList tags={project.stack} />
    </header>
  );
}
