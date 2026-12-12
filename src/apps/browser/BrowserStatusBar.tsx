import type { ReactElement } from 'react';
import { PixelIcon, StatusBar, StatusBarCell } from '@/ui';

export interface BrowserStatusBarProps {
  isMobile: boolean;
}

/** Lock, "Document: Done" and the host name. */
export function BrowserStatusBar({ isMobile }: BrowserStatusBarProps): ReactElement {
  return (
    <StatusBar>
      <StatusBarCell className="flex items-center px-6 py-3">
        <PixelIcon kind="lock" size={16} />
      </StatusBarCell>
      <StatusBarCell isFlexible>Document: Done</StatusBarCell>
      {!isMobile && <StatusBarCell className="w-120">omer-os.local</StatusBarCell>}
    </StatusBar>
  );
}
