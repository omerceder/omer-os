import type { CaseStudy, Project } from '@/content/types';
import { caseStudyNeighbours } from './caseStudyNeighbours';

const CASE_STUDY: CaseStudy = {
  timeline: '',
  team: '',
  type: '',
  problem: '',
  built: [],
  highlight: '',
  snippetFile: '',
  snippet: '',
  results: [],
  learned: '',
  gallery: [],
};

function project(slug: string, hasCaseStudy: boolean): Project {
  return {
    slug,
    name: slug,
    tagline: '',
    description: '',
    role: '',
    result: '',
    year: '',
    stack: [],
    sourceUrl: '',
    ...(hasCaseStudy ? { caseStudy: CASE_STUDY } : {}),
  };
}

describe('caseStudyNeighbours', () => {
  it('has none when there is one case study', () => {
    expect(caseStudyNeighbours([project('a', true), project('b', false)], 'a')).toEqual({
      previous: null,
      next: null,
    });
  });

  it('wraps around and skips projects without a case study', () => {
    const projects = [
      project('a', true),
      project('b', false),
      project('c', true),
      project('d', true),
    ];
    const { previous, next } = caseStudyNeighbours(projects, 'a');
    expect(previous?.slug).toBe('d');
    expect(next?.slug).toBe('c');
  });
});
