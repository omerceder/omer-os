import type { ReactElement } from 'react';
import type { IconKind } from '@/ui';
import { Toolbar, ToolbarButton, ToolbarSeparator } from '@/ui';

const EDIT_TOOLS: readonly { icon: IconKind; label: string }[] = [
  { icon: 'cut', label: 'Cut' },
  { icon: 'copy', label: 'Copy' },
  { icon: 'paste', label: 'Paste' },
  { icon: 'undo', label: 'Undo' },
  { icon: 'check', label: 'Check' },
  { icon: 'attach', label: 'Attach' },
];

export interface MailToolbarProps {
  /** The compose form's id: Send submits it. */
  formId: string;
  isMobile: boolean;
  isSendDisabled: boolean;
}

/** Send, then Outlook-style editing tools that are only for show. */
export function MailToolbar({ formId, isMobile, isSendDisabled }: MailToolbarProps): ReactElement {
  return (
    <Toolbar aria-label="Compose tools" className="flex-wrap">
      <ToolbarButton
        type="submit"
        form={formId}
        icon="send"
        label="Send"
        disabled={isSendDisabled}
        className="h-50 w-64 text-12 font-bold"
      />
      {/* Decorative, like the menu bar: inert keeps them out of the tab order and the a11y tree. */}
      <div inert className="flex items-center gap-2">
        {isMobile ? (
          <ToolbarButton icon="attach" label="Attach" variant="flat" className="w-64 text-12" />
        ) : (
          <>
            <ToolbarSeparator className="mx-4 h-40" />
            {EDIT_TOOLS.map((tool) => (
              <ToolbarButton key={tool.label} icon={tool.icon} label={tool.label} variant="flat" />
            ))}
          </>
        )}
      </div>
    </Toolbar>
  );
}
