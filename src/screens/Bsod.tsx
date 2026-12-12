import type { MouseEvent, ReactElement } from 'react';
import { blueScreen, osName } from '@/content/content';
import { useAnyKey } from '@/hooks/useAnyKey';
import { ScreenSkipButton } from './ScreenSkipButton';

export interface BsodProps {
  /** Back to the desktop (the home route). */
  onContinue: () => void;
}

/** 404 as a Windows-style fatal exception. Any key or click continues. */
export function Bsod({ onContinue }: BsodProps): ReactElement {
  useAnyKey(onContinue);

  function handleReturn(event: MouseEvent<HTMLAnchorElement>): void {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
    event.preventDefault();
    onContinue();
  }

  return (
    <main className="relative box-border flex h-dvh w-full items-center justify-center overflow-hidden bg-bsod p-24 font-terminal text-[clamp(20px,2.2vw,31px)] leading-[1.35] text-white">
      <ScreenSkipButton label="Continue to the desktop" onSkip={onContinue} />
      <div className="relative flex max-w-900 flex-col gap-[1.1em]">
        <h1 className="m-0 self-center bg-bsod-panel px-16 text-[1.15em] leading-[1.3] font-normal text-bsod">
          {osName.toUpperCase()}
        </h1>
        <p className="m-0">{blueScreen.message}</p>
        <ul className="m-0 flex list-none flex-col gap-8 p-0">
          {blueScreen.hints.map((hint) => (
            <li key={hint}>{hint}</li>
          ))}
        </ul>
        <p className="mt-[0.4em] mb-0 self-center">
          {blueScreen.prompt}
          <span aria-hidden="true" className="animate-cursor">
            _
          </span>
        </p>
        <a
          href="/"
          onClick={handleReturn}
          className="self-center bg-bsod-panel px-18 py-2 text-bsod no-underline hover:text-black"
        >
          {blueScreen.returnLink}
        </a>
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 scanlines" />
    </main>
  );
}
