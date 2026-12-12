import { useCallback, useState } from 'react';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { useSessionFlag } from '@/hooks/useSessionFlag';
import { initialBootPhase, nextBootPhase, type BootPhase } from './bootPhase';

const BOOTED_KEY = 'omer-os:booted';

export interface BootSequence {
  phase: BootPhase;
  /** Changes on every restart, so the desktop remounts fresh after Shut Down. */
  sessionNumber: number;
  /** The current screen finished or was skipped. */
  advance: () => void;
  /** Shut Down: replay the boot, then a fresh desktop. */
  restart: () => void;
}

/** Boot → splash → desktop, once per browser session. */
export function useBootSequence(): BootSequence {
  const [hasBooted, markBooted] = useSessionFlag(BOOTED_KEY);
  const prefersReducedMotion = usePrefersReducedMotion();
  const [phase, setPhase] = useState(() => initialBootPhase({ hasBooted, prefersReducedMotion }));
  const [sessionNumber, setSessionNumber] = useState(0);

  const advance = useCallback(() => {
    const next = nextBootPhase(phase);
    if (next === 'desktop') markBooted();
    setPhase(next);
  }, [phase, markBooted]);

  const restart = useCallback(() => {
    setSessionNumber((current) => current + 1);
    setPhase(prefersReducedMotion ? 'desktop' : 'boot');
  }, [prefersReducedMotion]);

  return { phase, sessionNumber, advance, restart };
}
