import { useId, useRef, type ReactElement } from 'react';
import { cn } from '@/lib/cn';
import { MenuBar, type MenuBarMenu } from '@/ui';
import { ComposeForm } from './ComposeForm';
import type { MailField } from './logic';
import { MailFolders } from './MailFolders';
import { MailStatusBar } from './MailStatusBar';
import { MailToolbar } from './MailToolbar';
import { SendErrorDialog } from './SendErrorDialog';
import { SentScreen } from './SentScreen';
import { useOmerMail, type MailServices } from './useOmerMail';
import { useRefCallbacks } from '@/hooks/useRefCallbacks';

const MENUS: readonly MenuBarMenu[] = [
  { id: 'file', label: 'File', mnemonic: 'F' },
  { id: 'edit', label: 'Edit', mnemonic: 'E' },
  { id: 'view', label: 'View', mnemonic: 'V' },
  { id: 'insert', label: 'Insert', mnemonic: 'I' },
  { id: 'format', label: 'Format', mnemonic: 'o' },
  { id: 'tools', label: 'Tools', mnemonic: 'T' },
  { id: 'message', label: 'Message', mnemonic: 'M' },
  { id: 'help', label: 'Help', mnemonic: 'H' },
];

export interface OmerMailProps {
  services: MailServices;
  isMobile: boolean;
}

/** The compose window. `services` is the outside world, so tests can fake it. */
export function OmerMail({ services, isMobile }: OmerMailProps): ReactElement {
  const mailbox = useOmerMail(services);
  const formId = useId();
  const statusId = useId();
  const fieldRefs = useRef<Partial<Record<MailField, HTMLElement | null>>>({});
  const fieldRef = useRefCallbacks<MailField, HTMLElement>((field, element) => {
    fieldRefs.current[field] = element;
  });
  const { status } = mailbox;

  function handleSubmit(): void {
    const invalidField = mailbox.submit();
    if (invalidField) fieldRefs.current[invalidField]?.focus();
  }

  return (
    <div
      className={cn(
        'relative box-border flex min-h-0 grow flex-col bg-face text-13 text-black',
        status === 'sending' && 'cursor-wait',
      )}
    >
      {!isMobile && <MenuBar menus={MENUS} />}
      <MailToolbar
        formId={formId}
        isMobile={isMobile}
        isSendDisabled={status === 'sent' || status === 'sending'}
      />
      <div className="flex min-h-0 grow gap-4 px-4">
        {!isMobile && <MailFolders />}
        {status === 'sent' ? (
          <SentScreen onWriteAnother={mailbox.writeAnother} />
        ) : (
          <ComposeForm
            formId={formId}
            errorId={statusId}
            mailbox={mailbox}
            isMobile={isMobile}
            fieldRef={fieldRef}
            onSubmit={handleSubmit}
          />
        )}
      </div>
      <MailStatusBar status={status} errors={mailbox.errors} messageId={statusId} />
      {status === 'failed' && (
        <SendErrorDialog
          onRetry={handleSubmit}
          onUseMailApp={mailbox.openMailApp}
          onCancel={mailbox.dismissError}
        />
      )}
    </div>
  );
}
