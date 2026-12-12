import { Fragment, type ReactElement } from 'react';
import { bootScreen, osBrand } from '@/content/content';
import type { BiosLine } from '@/content/types';
import { useAnyKey } from '@/hooks/useAnyKey';
import { useTimeout } from '@/hooks/useTimeout';
import { OsLogo } from '@/ui';
import { BiosText } from './BiosText';
import { ScreenSkipButton } from './ScreenSkipButton';
import { BOOT_DURATION_MS, BOOT_STARTING_DELAY_MS, bootLineDelayMs } from './timing';

/** Lines are unique copy, so their text is a stable key (the blank line is the only empty one). */
function lineKey(line: BiosLine): string {
  return line.map((segment) => segment.text).join('') || 'blank';
}

export interface BootProps {
  /** Called when the boot finishes or is skipped. */
  onDone: () => void;
}

/** BIOS boot screen: self-test lines appear one by one; any key or click skips. */
export function Boot({ onDone }: BootProps): ReactElement {
  useTimeout(onDone, BOOT_DURATION_MS);
  useAnyKey(onDone);

  return (
    <main className="relative box-border flex h-dvh w-full flex-col overflow-hidden bg-black px-[clamp(16px,4vw,60px)] py-[clamp(16px,3vw,44px)] font-terminal text-[clamp(18px,1.9vw,28px)] leading-[1.22] text-face">
      <div className="flex items-start justify-between gap-24">
        <pre className="m-0 whitespace-pre-wrap [font:inherit]">
          {bootScreen.header.map((line, index) => (
            <Fragment key={lineKey(line)}>
              {index > 0 && '\n'}
              <BiosText line={line} />
            </Fragment>
          ))}
        </pre>
        <div
          aria-hidden="true"
          className="flex shrink-0 items-center gap-12 border-2 border-solid border-bios-blue px-12 py-8 text-bios-blue"
        >
          <OsLogo size={48} />
          <span className="flex flex-col leading-none">
            <span className="text-[1.2em] text-bios-white">{osBrand.biosVendor}</span>
            <span>{osBrand.biosName}</span>
          </span>
        </div>
      </div>
      <div className="mt-[1.2em] whitespace-pre-wrap">
        {bootScreen.selfTest.map((line, index) => (
          <span
            key={lineKey(line)}
            className="block animate-appear"
            style={{ animationDelay: `${String(bootLineDelayMs(index))}ms` }}
          >
            <BiosText line={line} />
          </span>
        ))}
        <span
          className="block animate-appear text-bios-white"
          style={{ animationDelay: `${String(BOOT_STARTING_DELAY_MS)}ms` }}
        >
          {bootScreen.starting}
          <span aria-hidden="true" className="animate-cursor">
            _
          </span>
        </span>
      </div>
      <p className="mt-auto mb-0 flex flex-wrap justify-between gap-x-24 gap-y-8">
        <span>
          Press <span className="text-bios-white">DEL</span> to enter SETUP
        </span>
        <span className="text-bios-white">Click or press any key to skip</span>
      </p>
      <ScreenSkipButton label="Skip the boot screen" onSkip={onDone} />
    </main>
  );
}
