import type { Project } from '@/content/types';
import { projectLinks } from './projectLinks';

const BASE: Project = {
  slug: 'demo-app',
  name: 'Demo app',
  tagline: '',
  description: '',
  role: '',
  result: '',
  year: '2025',
  stack: [],
  sourceUrl: 'https://github.com/x/demo-app',
};

describe('projectLinks', () => {
  it('points Demo at the projects section until there is a demo', () => {
    expect(projectLinks(BASE, 'short')).toEqual([
      { label: 'Demo »', href: '#hp-projects', isExternal: false },
      { label: 'Source »', href: 'https://github.com/x/demo-app', isExternal: true },
    ]);
  });

  it('adds the case study and a real demo', () => {
    const project: Project = {
      ...BASE,
      demoUrl: 'https://demo.example',
      caseStudy: {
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
      },
    };
    expect(projectLinks(project, 'long').map((link) => [link.label, link.href])).toEqual([
      ['Live demo »', 'https://demo.example'],
      ['Source code »', 'https://github.com/x/demo-app'],
      ['Case study »', '/projects/demo-app'],
    ]);
  });

  it('leaves out the source link for a private codebase', () => {
    const project: Project = { ...BASE, demoUrl: 'https://demo.example' };
    delete project.sourceUrl;
    expect(projectLinks(project, 'short')).toEqual([
      { label: 'Demo »', href: 'https://demo.example', isExternal: true },
    ]);
  });
});
