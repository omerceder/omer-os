import type { ReactElement } from 'react';
import { homepage, siteLabels } from '@/content/content';
import type { Project } from '@/content/types';
import { PixelIcon } from '@/ui';
import { PictureFrame } from '../components/PictureFrame';
import { LinkRow } from '../components/LinkRow';
import { TagList } from '../components/TagList';
import { projectLinks } from './projectLinks';

export interface FeaturedProjectProps {
  project: Project;
}

/** The big dashed card with the "NEW!" sticker. */
export function FeaturedProject({ project }: FeaturedProjectProps): ReactElement {
  return (
    <article className="relative flex flex-wrap gap-18 border-2 border-dashed border-navy bg-white p-16">
      <span
        aria-hidden="true"
        className="absolute -top-14 right-16 rotate-6 border-2 border-solid border-black bg-site-yellow px-10 py-2 font-pixel text-18 font-bold text-site-alert"
      >
        {siteLabels.newBadge}
      </span>
      <PictureFrame
        picture={project.screenshot}
        placeholder={{
          description: 'Project screenshot placeholder',
          label: homepage.projects.screenshotLabel,
          icon: <PixelIcon kind="image" size={32} />,
        }}
        width={800}
        height={500}
        className="aspect-[16/10] flex-[1_1_260px] border-3"
      />
      <div className="flex min-w-0 flex-[1_1_260px] flex-col gap-8">
        <span className="font-terminal text-20 leading-none text-site-maroon">
          {homepage.projects.featuredLabel}
        </span>
        <h3 className="m-0 font-serif text-26 leading-[1.15] text-navy">{project.name}</h3>
        <p className="m-0">{project.description}</p>
        <dl className="m-0 grid grid-cols-[64px_minmax(0,1fr)] gap-x-10 gap-y-2 text-13">
          <dt className="font-bold">{siteLabels.project.role}</dt>
          <dd className="m-0">{project.role}</dd>
          <dt className="font-bold">{siteLabels.project.result}</dt>
          <dd className="m-0">{project.result}</dd>
          <dt className="font-bold">{siteLabels.project.year}</dt>
          <dd className="m-0">{project.year}</dd>
        </dl>
        <TagList tags={project.stack} />
        <LinkRow links={projectLinks(project, 'long')} />
      </div>
    </article>
  );
}
