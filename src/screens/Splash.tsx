import type { ReactElement } from 'react';
import { osBrand, osName, splashCredit } from '@/content/content';
import { useAnyKey } from '@/hooks/useAnyKey';
import { useTimeout } from '@/hooks/useTimeout';
import { OsLogo } from '@/ui';
import { ScreenSkipButton } from './ScreenSkipButton';
import { SPLASH_BLOCK_COUNT, SPLASH_DURATION_MS, splashBlockDelayMs } from './timing';

const BLOCKS = Array.from({ length: SPLASH_BLOCK_COUNT }, (_, index) => index);

export interface SplashProps {
  onDone: () => void;
}

/** "Omer OS — Portfolio Edition" with a block loading bar. */
export function Splash({ onDone }: SplashProps): ReactElement {
  useTimeout(onDone, SPLASH_DURATION_MS);
  useAnyKey(onDone);

  return (
    <main className="relative box-border flex h-dvh w-full flex-col items-center justify-center gap-28 overflow-hidden bg-black p-24 text-center font-ui text-white">
      <div className="flex flex-wrap items-center justify-center gap-24">
        <OsLogo size={128} className="shrink-0 shadow-[6px_6px_0_var(--color-title-blue)]" />
        <div className="flex flex-col items-start text-left">
          <h1 className="m-0 font-pixel text-[clamp(56px,7vw,104px)] leading-[0.95] font-bold tracking-[2px] text-shadow-[5px_5px_0_var(--color-navy)]">
            {osBrand.owner} <span className="font-normal text-splash-os">{osBrand.product}</span>
          </h1>
          <p className="mt-6 mb-0 font-terminal text-[clamp(26px,2.6vw,38px)] leading-none text-folder">
            {osBrand.edition} Edition
          </p>
        </div>
      </div>
      <div className="flex w-[min(420px,100%)] flex-col items-center gap-10">
        <div
          role="progressbar"
          aria-label={`Starting ${osName}`}
          className="box-border grid h-26 w-full grid-cols-18 gap-3 bg-splash-well p-4 bevel-splash"
        >
          {BLOCKS.map((block) => (
            <span
              key={block}
              className="animate-appear bg-title-blue shadow-[inset_0_-3px_var(--color-navy)]"
              style={{ animationDelay: `${String(splashBlockDelayMs(block))}ms` }}
            />
          ))}
        </div>
        <p className="m-0 text-14 text-face">
          {/* One text node, as before: splitting it shifts the glyphs by a subpixel. */}
          {`Starting ${osName}`}
          <span className="animate-cursor">…</span>
        </p>
      </div>
      <p className="absolute inset-x-0 bottom-24 m-0 flex flex-wrap justify-between gap-x-24 gap-y-6 px-24 text-13 text-splash-footer">
        <span>{splashCredit}</span>
        <span className="text-white">Click or press any key to skip</span>
      </p>
      <ScreenSkipButton label="Skip to the desktop" onSkip={onDone} />
    </main>
  );
}
