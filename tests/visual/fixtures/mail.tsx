/**
 * Test-only page for the visual tests: Omer Mail on its own at its window size (820×540).
 * Nothing is sent from here.
 */
import { StrictMode, type ReactElement } from 'react';
import { createRoot } from 'react-dom/client';
import '@/theme/fonts';
import './fixtures.css';
import { OmerMail } from '@/apps/mail/OmerMail';
import type { MailServices } from '@/apps/mail/useOmerMail';

const SERVICES: MailServices = {
  formId: 'fixture',
  to: 'fixture@example.com',
  fetchImpl: () => Promise.resolve(new Response('{}')),
  openUrl: () => undefined,
};

function Fixture(): ReactElement {
  return (
    <div className="flex h-[540px] w-[820px]">
      <OmerMail services={SERVICES} isMobile={false} />
    </div>
  );
}

const root = document.getElementById('root');
if (!root) throw new Error('Missing #root');
createRoot(root).render(
  <StrictMode>
    <Fixture />
  </StrictMode>,
);
