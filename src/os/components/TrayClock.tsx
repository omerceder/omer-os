import type { ReactElement } from 'react';
import { useMinuteClock } from '@/hooks/useMinuteClock';
import { formatClock } from '@/lib/formatClock';
import { cn } from '@/lib/cn';
import { PixelIcon } from '@/ui';

export interface TrayClockProps {
  isMobile: boolean;
}

/** System tray: network icon (desktop only) and the clock. */
export function TrayClock({ isMobile }: TrayClockProps): ReactElement {
  const now = useMinuteClock();
  return (
    <div
      className={cn(
        'flex shrink-0 items-center gap-8 px-10 text-12 bevel-status',
        isMobile ? 'h-44' : 'h-32',
      )}
    >
      {!isMobile && <PixelIcon kind="network" size={16} />}
      <time dateTime={now.toISOString()}>{formatClock(now)}</time>
    </div>
  );
}
