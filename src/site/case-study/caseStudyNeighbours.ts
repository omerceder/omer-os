import type { Project } from '@/content/types';

export interface CaseStudyNeighbours {
  previous: Project | null;
  next: Project | null;
}

/** The case studies before and after this one, wrapping around; none when it is the only one. */
export function caseStudyNeighbours(
  projects: readonly Project[],
  slug: string,
): CaseStudyNeighbours {
  const withCaseStudy = projects.filter((project) => project.caseStudy !== undefined);
  const index = withCaseStudy.findIndex((project) => project.slug === slug);
  const count = withCaseStudy.length;
  if (index === -1 || count < 2) return { previous: null, next: null };
  return {
    previous: withCaseStudy[(index - 1 + count) % count] ?? null,
    next: withCaseStudy[(index + 1) % count] ?? null,
  };
}
