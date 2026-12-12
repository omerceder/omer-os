import type { ReactElement } from 'react';
import { mail } from '@/content/content';
import { Button, PixelIcon } from '@/ui';

export interface SentScreenProps {
  onWriteAnother: () => void;
}

/** "Message sent!". */
export function SentScreen({ onWriteAnother }: SentScreenProps): ReactElement {
  return (
    <div
      role="status"
      className="flex min-w-0 grow flex-col items-center justify-center gap-12 bg-white p-24 text-center bevel-field"
    >
      <PixelIcon kind="send" size={64} />
      <p className="m-0 font-pixel text-26 font-bold text-navy">{mail.sentTitle}</p>
      <p className="m-0 max-w-360 leading-[1.5]">{mail.sentText}</p>
      <Button className="h-32 px-16 text-13" onClick={onWriteAnother}>
        Write another
      </Button>
    </div>
  );
}
