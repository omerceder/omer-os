import { render, screen } from '@testing-library/react';
import type { Project } from '@/content/types';
import { SiteContext, type SiteContextValue } from '../siteContext';
import { ProjectCard } from './ProjectCard';

const site: SiteContextValue = { isCompact: false, openMail: vi.fn(), openResume: vi.fn() };

const project: Project = {
  slug: 'demo',
  name: 'Demo',
  tagline: 'A demo project.',
  description: 'A demo project.',
  role: '',
  result: '',
  year: '2026',
  stack: ['TypeScript'],
};

function renderCard(card: Project): void {
  render(
    <SiteContext value={site}>
      <ProjectCard project={card} />
    </SiteContext>,
  );
}

describe('ProjectCard', () => {
  it('shows a grey thumbnail while the project has no screenshot', () => {
    renderCard(project);
    expect(screen.queryByRole('img')).not.toBeInTheDocument();
  });

  it('shows the screenshot as a lazy thumbnail once it is set', () => {
    renderCard({ ...project, screenshot: { src: '/images/demo.webp', alt: 'The demo app' } });
    const image = screen.getByRole('img', { name: 'The demo app' });
    expect(image).toHaveAttribute('src', '/images/demo.webp');
    expect(image).toHaveAttribute('loading', 'lazy');
  });
});
