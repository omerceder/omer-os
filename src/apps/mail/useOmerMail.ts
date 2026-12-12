import { useRef, useState } from 'react';
import {
  EMPTY_DRAFT,
  STARTER_DRAFT,
  hasErrors,
  mailtoHref,
  sendDraft,
  validateDraft,
  validateField,
  type MailDraft,
  type MailErrors,
  type MailField,
} from './logic';

/** Where the message is: being written, on its way, delivered, failed, or handed to a mail app. */
export type MailStatus = 'composing' | 'sending' | 'sent' | 'failed' | 'handedOff';

export interface MailServices {
  /** Formspree form id; without one, Send opens the visitor's mail app instead. */
  formId: string | undefined;
  /** Omer's address, for the `mailto:` fallback. */
  to: string;
  fetchImpl: typeof fetch;
  /** Opens a `mailto:` link. */
  openUrl: (url: string) => void;
}

export interface OmerMail {
  draft: MailDraft;
  errors: MailErrors;
  status: MailStatus;
  setField: (field: keyof MailDraft, value: string) => void;
  /** Validates a field when the visitor leaves it. */
  blurField: (field: MailField) => void;
  /** Validates everything and sends. Returns the first invalid field, to move focus to it. */
  submit: () => MailField | null;
  /** From the error dialog: hand the message to the visitor's own mail app. */
  openMailApp: () => void;
  dismissError: () => void;
  writeAnother: () => void;
}

/** Omer Mail's form state and sending. */
export function useOmerMail({ formId, to, fetchImpl, openUrl }: MailServices): OmerMail {
  const [draft, setDraft] = useState<MailDraft>(STARTER_DRAFT);
  const [errors, setErrors] = useState<MailErrors>({});
  const [status, setStatus] = useState<MailStatus>('composing');
  // Read synchronously by submit(): a second click in the same frame still sees the first send.
  const isSendingRef = useRef(false);

  function setField(field: keyof MailDraft, value: string): void {
    setDraft((current) => ({ ...current, [field]: value }));
    // Once a field shows an error, clear it as soon as the visitor fixes it. A field's check
    // reads only that field, so the new value is all it needs.
    if ((field === 'from' || field === 'message') && errors[field]) {
      updateError(field, validateField(field, { ...EMPTY_DRAFT, [field]: value }));
    }
  }

  function updateError(field: MailField, error: string | null): void {
    setErrors((current) => {
      const next: MailErrors = {};
      for (const key of ['from', 'message'] as const) {
        const message = key === field ? error : current[key];
        if (message) next[key] = message;
      }
      return next;
    });
  }

  async function send(): Promise<void> {
    if (!formId) {
      if (import.meta.env.DEV) {
        console.warn('No Formspree form id: Omer Mail opens the mail app instead.');
      }
      openUrl(mailtoHref(to, draft));
      setStatus('handedOff');
      return;
    }
    isSendingRef.current = true;
    setStatus('sending');
    const result = await sendDraft(draft, formId, fetchImpl);
    isSendingRef.current = false;
    setStatus(result === 'sent' ? 'sent' : 'failed');
  }

  function submit(): MailField | null {
    if (isSendingRef.current) return null;
    const found = validateDraft(draft);
    setErrors(found);
    if (hasErrors(found)) return found.from ? 'from' : 'message';
    void send();
    return null;
  }

  return {
    draft,
    errors,
    status,
    setField,
    blurField: (field) => {
      updateError(field, validateField(field, draft));
    },
    submit,
    openMailApp: () => {
      openUrl(mailtoHref(to, draft));
      setStatus('handedOff');
    },
    dismissError: () => {
      setStatus('composing');
    },
    writeAnother: () => {
      setDraft(STARTER_DRAFT);
      setErrors({});
      setStatus('composing');
    },
  };
}
