import { projects } from '@/content/content';

/** Projects that have a case study page at /projects/<slug>. */
export const CASE_STUDY_SLUGS: readonly string[] = projects
  .filter((project) => project.caseStudy !== undefined)
  .map((project) => project.slug);
