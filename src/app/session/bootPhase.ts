/** Where the visitor is in the start-up sequence. */
export type BootPhase = 'boot' | 'splash' | 'desktop';

export interface BootConditions {
  /** The boot already played in this browser session. */
  hasBooted: boolean;
  prefersReducedMotion: boolean;
}

/** First phase on load: the boot plays once per session, and never with reduced motion. */
export function initialBootPhase({ hasBooted, prefersReducedMotion }: BootConditions): BootPhase {
  return hasBooted || prefersReducedMotion ? 'desktop' : 'boot';
}

/** The phase after the current one finishes or is skipped. */
export function nextBootPhase(phase: BootPhase): BootPhase {
  return phase === 'boot' ? 'splash' : 'desktop';
}
