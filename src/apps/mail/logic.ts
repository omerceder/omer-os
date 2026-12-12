/**
 * Omer Mail's rules, framework-free: what a valid message is, how it reaches
 * Formspree, and the `mailto:` fallback.
 */
import { mail } from '@/content/content';

export interface MailDraft {
  from: string;
  subject: string;
  message: string;
  /** Honeypot: hidden from people, so anything typed here came from a bot. */
  website: string;
}

export const EMPTY_DRAFT: MailDraft = { from: '', subject: '', message: '', website: '' };

/** What a new message starts as: the opening lines, waiting for the visitor's reason to write. */
export const STARTER_DRAFT: MailDraft = { ...EMPTY_DRAFT, message: mail.starterMessage };

/** Longest text each field accepts (254 is the longest valid e-mail address). */
export const MAX_LENGTH = { from: 254, subject: 200, message: 5000 } as const;

/** A send that takes longer than this is treated as failed, so the form never hangs. */
export const SEND_TIMEOUT_MS = 15_000;

// Formspree form ids are short and alphanumeric; anything else is a typo or a pasted URL.
const FORM_ID_PATTERN = /^[a-z0-9]{4,32}$/i;

/**
 * The form to send to: the env override when it is set and looks like a form id, otherwise the
 * one in content.ts. An empty override (as in a copied .env.example) counts as unset.
 */
export function resolveFormId(override: string | undefined, fallback: string): string | undefined {
  for (const candidate of [override?.trim(), fallback.trim()]) {
    if (candidate && FORM_ID_PATTERN.test(candidate)) return candidate;
  }
  return undefined;
}

export type MailField = 'from' | 'message';

export type MailErrors = Partial<Record<MailField, string>>;

// Deliberately loose: one @, something on each side, a dot in the domain. The server decides.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Checks one field; `null` when it is fine. */
export function validateField(field: MailField, draft: MailDraft): string | null {
  if (field === 'from') {
    const from = draft.from.trim();
    if (from === '') return mail.errors.missingFrom;
    if (!EMAIL_PATTERN.test(from)) return mail.errors.invalidFrom;
    return null;
  }
  const message = draft.message.trim();
  if (message === '') return mail.errors.missingMessage;
  if (message === mail.starterMessage.trim()) return mail.errors.unfinishedMessage;
  return null;
}

/** Every problem with the draft, in form order. */
export function validateDraft(draft: MailDraft): MailErrors {
  const errors: MailErrors = {};
  for (const field of ['from', 'message'] as const) {
    const error = validateField(field, draft);
    if (error !== null) errors[field] = error;
  }
  return errors;
}

export function hasErrors(errors: MailErrors): boolean {
  return Object.keys(errors).length > 0;
}

/** Opens the visitor's own mail app with the draft filled in. */
export function mailtoHref(to: string, draft: MailDraft): string {
  const params = new URLSearchParams();
  if (draft.subject.trim()) params.set('subject', draft.subject.trim());
  params.set('body', draft.message);
  // URLSearchParams writes spaces as "+", which mail apps show literally.
  return `mailto:${to}?${params.toString().replace(/\+/g, '%20')}`;
}

export function formspreeUrl(formId: string): string {
  return `https://formspree.io/f/${encodeURIComponent(formId)}`;
}

export type SendResult = 'sent' | 'failed';

/**
 * POSTs the draft to Formspree as JSON. `fetchImpl` is the network boundary, so tests pass a
 * fake. The honeypot goes as Formspree's `_gotcha` field: Formspree quietly drops any message
 * where it is filled, and the sender still sees success, so bots learn nothing.
 */
export async function sendDraft(
  draft: MailDraft,
  formId: string,
  fetchImpl: typeof fetch,
): Promise<SendResult> {
  try {
    const response = await fetchImpl(formspreeUrl(formId), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        email: draft.from.trim(),
        _subject: draft.subject.trim() || mail.defaultSubject,
        message: draft.message,
        _gotcha: draft.website,
      }),
      signal: AbortSignal.timeout(SEND_TIMEOUT_MS),
    });
    return response.ok ? 'sent' : 'failed';
  } catch {
    return 'failed';
  }
}
