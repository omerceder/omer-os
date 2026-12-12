import { useId, type ReactElement, type RefCallback } from 'react';
import { mail, profile } from '@/content/content';
import { cn } from '@/lib/cn';
import { PixelIcon } from '@/ui';
import { FormatBar } from './FormatBar';
import { MAX_LENGTH, type MailField } from './logic';
import type { OmerMail } from './useOmerMail';

export interface ComposeFormProps {
  formId: string;
  /** Status-bar cell that shows field errors, for `aria-describedby`. */
  errorId: string;
  mailbox: OmerMail;
  isMobile: boolean;
  /** Callback refs for the fields that can be invalid, so Mail can focus the first problem. */
  fieldRef: (field: MailField) => RefCallback<HTMLElement>;
  onSubmit: () => void;
}

const FIELD_CLASSES =
  'box-border h-26 min-w-0 border-0 bg-white px-8 font-inherit text-13 bevel-field focus-dotted';

/** To, From, Subject and the message. */
export function ComposeForm({
  formId,
  errorId,
  mailbox,
  isMobile,
  fieldRef,
  onSubmit,
}: ComposeFormProps): ReactElement {
  const ids = { from: useId(), subject: useId(), message: useId(), website: useId() };
  const { draft, errors, status } = mailbox;
  const isSending = status === 'sending';

  function invalidProps(field: MailField) {
    return errors[field]
      ? { 'aria-invalid': true as const, 'aria-describedby': errorId }
      : { 'aria-invalid': false as const };
  }

  return (
    <form
      id={formId}
      noValidate
      aria-label="New message"
      aria-busy={isSending}
      className={cn('flex min-w-0 grow flex-col gap-6', isSending && 'cursor-wait')}
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit();
      }}
    >
      <div className="grid grid-cols-[64px_minmax(0,1fr)] items-center gap-x-6 gap-y-5 pt-2">
        <span className="flex items-center gap-4 text-12">
          <PixelIcon kind="addressbook" size={16} />
          To:
        </span>
        <span className="box-border flex h-26 items-center overflow-hidden bg-white px-8 whitespace-nowrap bevel-field">
          <span className="border-0 border-b border-solid border-link px-4 text-link">
            {profile.name} &lt;{profile.email}&gt;
          </span>
        </span>
        <label htmlFor={ids.from} className="text-12">
          <u>F</u>rom:
        </label>
        <input
          ref={fieldRef('from')}
          id={ids.from}
          name="from"
          type="email"
          required
          autoComplete="email"
          maxLength={MAX_LENGTH.from}
          placeholder={mail.placeholders.from}
          value={draft.from}
          readOnly={isSending}
          className={FIELD_CLASSES}
          onChange={(event) => {
            mailbox.setField('from', event.target.value);
          }}
          onBlur={() => {
            mailbox.blurField('from');
          }}
          {...invalidProps('from')}
        />
        <label htmlFor={ids.subject} className="text-12">
          <u>S</u>ubject:
        </label>
        <input
          id={ids.subject}
          name="subject"
          type="text"
          maxLength={MAX_LENGTH.subject}
          placeholder={mail.placeholders.subject}
          value={draft.subject}
          readOnly={isSending}
          className={FIELD_CLASSES}
          onChange={(event) => {
            mailbox.setField('subject', event.target.value);
          }}
        />
      </div>
      {/* Bots fill every field; people never see this one. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-1 w-1 overflow-hidden">
        <label htmlFor={ids.website}>Leave this empty</label>
        <input
          id={ids.website}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={draft.website}
          onChange={(event) => {
            mailbox.setField('website', event.target.value);
          }}
        />
      </div>
      {!isMobile && <FormatBar />}
      <label htmlFor={ids.message} className="sr-only">
        Message
      </label>
      <textarea
        ref={fieldRef('message')}
        id={ids.message}
        name="message"
        required
        maxLength={MAX_LENGTH.message}
        placeholder={mail.placeholders.message}
        value={draft.message}
        readOnly={isSending}
        className="box-border min-h-150 grow resize-none border-0 bg-white px-10 py-8 font-inherit text-13 leading-[1.5] bevel-field focus-dotted"
        onChange={(event) => {
          mailbox.setField('message', event.target.value);
        }}
        onFocus={(event) => {
          // Untouched starter: put the caret after "because", where the visitor's words go.
          // Deferred so it lands after the click that focused the box sets its own caret.
          const textarea = event.currentTarget;
          if (textarea.value !== mail.starterMessage) return;
          requestAnimationFrame(() => {
            const end = textarea.value.length;
            textarea.setSelectionRange(end, end);
          });
        }}
        onBlur={() => {
          mailbox.blurField('message');
        }}
        {...invalidProps('message')}
      />
    </form>
  );
}
