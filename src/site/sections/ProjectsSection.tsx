import type { ReactElement } from 'react';
import { homepage, profile, projects } from '@/content/content';
import { sectionAnchor, sectionHeading } from '../anchors';
import { SiteSection } from '../components/SiteSection';
import { FeaturedProject } from './FeaturedProject';
import { ProjectCard } from './ProjectCard';

/** The featured project, then the rest as small cards. */
export function ProjectsSection(): ReactElement {
  const [featured, ...others] = projects;
  return (
    <SiteSection id={sectionAnchor('projects')} heading={sectionHeading('projects')}>
      {featured && <FeaturedProject project={featured} />}
      <div className="mt-14 flex flex-wrap gap-14">
        {others.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
      <p className="mt-14 mb-0 font-bold">
        <a href={profile.githubUrl} target="_blank" rel="noopener noreferrer">
          {homepage.projects.moreLink}
        </a>
      </p>
    </SiteSection>
  );
}
