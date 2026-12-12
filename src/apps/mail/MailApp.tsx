import type { ReactElement } from 'react';
import { profile } from '@/content/content';
import { useIsMobile } from '@/hooks/useMediaQuery';
import { resolveFormId } from './logic';
import { OmerMail } from './OmerMail';
import type { MailServices } from './useOmerMail';

const SERVICES: MailServices = {
  // The env var overrides the form in content.ts, e.g. a separate form for testing.
  formId: resolveFormId(import.meta.env.VITE_FORMSPREE_FORM_ID, profile.formspreeFormId),
  to: profile.email,
  fetchImpl: (input, init) => fetch(input, init),
  openUrl: (url) => {
    window.location.href = url;
  },
};

/** Omer Mail's window content: the compose form wired to Formspree and the page. */
export function MailApp(): ReactElement {
  return <OmerMail services={SERVICES} isMobile={useIsMobile()} />;
}
