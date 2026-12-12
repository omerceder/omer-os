import type { ReactElement } from 'react';
import { mail } from '@/content/content';
import { PixelIcon, StatusBar, StatusBarCell } from '@/ui';
import type { MailErrors } from './logic';
import type { MailStatus } from './useOmerMail';

const STATUS_TEXT: Readonly<Record<MailStatus, string>> = {
  composing: mail.readyStatus,
  sending: 'Sending your message…',
  sent: mail.sentStatus,
  failed: 'The message could not be sent.',
  handedOff: 'Your e-mail app should open with this message.',
};

export interface MailStatusBarProps {
  status: MailStatus;
  errors: MailErrors;
  /** The cell's id: invalid fields point at it with `aria-describedby`. */
  messageId: string;
}

/** The status line doubles as the form's error message, read out as it changes. */
export function MailStatusBar({ status, errors, messageId }: MailStatusBarProps): ReactElement {
  const error = errors.from ?? errors.message;
  return (
    <StatusBar className="px-3 pb-2">
      <StatusBarCell
        id={messageId}
        role="status"
        isFlexible
        className={error ? 'font-bold text-site-alert' : undefined}
      >
        {status === 'sending' && (
          <PixelIcon kind="hourglass" size={16} className="mr-6 inline-block align-middle" />
        )}
        {error ?? STATUS_TEXT[status]}
      </StatusBarCell>
      <StatusBarCell className="flex items-center gap-6">
        <PixelIcon kind="network" size={16} />
        Working online
      </StatusBarCell>
    </StatusBar>
  );
}
