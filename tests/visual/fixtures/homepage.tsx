/**
 * Test-only page for the visual tests: the homepage on its own, 1100px wide. `?compact`
 * gives the phone layout; `?case-study` shows the featured project's case study instead.
 */
import { StrictMode, type ReactElement } from 'react';
import { createRoot } from 'react-dom/client';
import '@/theme/fonts';
import './fixtures.css';
import { CaseStudyPage, HomePage, SiteContext, type SiteContextValue } from '@/site';

function ignore(): void {
  // Mail and the resume are separate windows; this page has nothing to open.
}

function Fixture(): ReactElement {
  const params = new URLSearchParams(window.location.search);
  const site: SiteContextValue = {
    isCompact: params.has('compact'),
    openMail: ignore,
    openResume: ignore,
  };
  return (
    <SiteContext value={site}>
      {params.has('case-study') ? <CaseStudyPage slug="featured-project" /> : <HomePage />}
    </SiteContext>
  );
}

const root = document.getElementById('root');
if (!root) throw new Error('Missing #root');
createRoot(root).render(
  <StrictMode>
    <Fixture />
  </StrictMode>,
);
