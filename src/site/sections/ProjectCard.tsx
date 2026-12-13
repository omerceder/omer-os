import type { ReactElement } from 'react';
import type { Project } from '@/content/types';
import { cn } from '@/lib/cn';
import { LinkRow } from '../components/LinkRow';
import { TagList } from '../components/TagList';
import { useSite } from '../siteContext';
import { projectLinks } from './projectLinks';

export interface ProjectCardProps {
  project: Project;
}

/** A small project card with a thumbnail: the project's screenshot, or a grey checkerboard. */
export function ProjectCard({ project }: ProjectCardProps): ReactElement {
  const { isCompact } = useSite();
  return (
    // On a phone the thumbnail goes above the text, so the text keeps the card's full width.
    <article
      className={cn(
        'flex min-w-0 flex-[1_1_260px] gap-12 border-2 border-solid border-site-card-edge bg-white p-12',
        isCompact && 'flex-col',
      )}
    >
      {project.screenshot ? (
        <img
          src={project.screenshot.src}
          alt={project.screenshot.alt}
          width={110}
          height={70}
          loading="lazy"
          decoding="async"
          className="box-border block h-70 w-110 shrink-0 border-2 border-ridge border-face object-cover"
        />
      ) : (
        <div
          aria-hidden="true"
          className="h-70 w-110 shrink-0 border-2 border-ridge border-face site-placeholder site-placeholder-small"
        />
      )}
      <div className="flex min-w-0 flex-col gap-4">
        <h3 className="m-0 font-serif text-20 leading-[1.2] text-navy">{project.name}</h3>
        <p className="m-0 text-13 leading-[1.5]">{project.tagline}</p>
        <TagList tags={project.stack} />
        <LinkRow links={projectLinks(project, 'short')} className="text-13" />
      </div>
    </article>
  );
}
