import { useEffect, useId, useRef, type KeyboardEvent, type ReactElement } from 'react';
import { mail, osBrand } from '@/content/content';
import { Button, PixelIcon } from '@/ui';

export interface SendErrorDialogProps {
  onRetry: () => void;
  onUseMailApp: () => void;
  onCancel: () => void;
}

/**
 * Sending failed: try again, or hand the message to the visitor's own mail app.
 * Not in the design, so it borrows the About dialog's chrome: grey face, navy title, OK-style
 * default button. Modal within Mail only; the rest of the desktop stays usable.
 */
export function SendErrorDialog({
  onRetry,
  onUseMailApp,
  onCancel,
}: SendErrorDialogProps): ReactElement {
  const titleId = useId();
  const textId = useId();
  const retryRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    retryRef.current?.focus();
  }, []);

  // aria-modal promises focus stays inside: Tab and Shift+Tab wrap around the three buttons,
  // and Escape cancels, like every dialog here.
  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>): void {
    if (event.key === 'Escape') {
      event.stopPropagation();
      onCancel();
      return;
    }
    if (event.key !== 'Tab') return;
    const buttons = [...event.currentTarget.querySelectorAll('button')];
    const first = buttons.at(0);
    const last = buttons.at(-1);
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last?.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first?.focus();
    }
  }

  return (
    <div className="absolute inset-0 z-10 flex items-center justify-center bg-black/20">
      {/* Keyboard handling only (focus trap, Escape); the buttons inside are the real controls. */}
      {/* eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions */}
      <div
        role="alertdialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={textId}
        className="flex w-360 flex-col bg-face p-3 bevel-window"
        onKeyDown={handleKeyDown}
      >
        <h2
          id={titleId}
          className="m-0 flex h-22 items-center px-6 font-pixel text-15 font-semibold title-bar-active text-white"
        >
          {osBrand.mailName}
        </h2>
        <div className="flex items-start gap-12 p-14">
          <PixelIcon kind="stop" size={32} />
          <p id={textId} className="m-0 leading-[1.45]">
            {mail.sendError}
          </p>
        </div>
        <div className="flex justify-end gap-6 px-14 pb-14">
          <Button ref={retryRef} isDefault className="h-28 px-12 font-bold" onClick={onRetry}>
            Try again
          </Button>
          <Button className="h-28 px-12" onClick={onUseMailApp}>
            Use my e-mail app
          </Button>
          <Button className="h-28 px-12" onClick={onCancel}>
            Cancel
          </Button>
        </div>
      </div>
    </div>
  );
}
