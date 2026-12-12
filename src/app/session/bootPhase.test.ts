import { initialBootPhase, nextBootPhase } from './bootPhase';

describe('initialBootPhase', () => {
  it('boots on the first visit of a session', () => {
    expect(initialBootPhase({ hasBooted: false, prefersReducedMotion: false })).toBe('boot');
  });

  it('goes straight to the desktop later in the session or with reduced motion', () => {
    expect(initialBootPhase({ hasBooted: true, prefersReducedMotion: false })).toBe('desktop');
    expect(initialBootPhase({ hasBooted: false, prefersReducedMotion: true })).toBe('desktop');
  });
});

describe('nextBootPhase', () => {
  it('runs boot → splash → desktop', () => {
    expect(nextBootPhase('boot')).toBe('splash');
    expect(nextBootPhase('splash')).toBe('desktop');
    expect(nextBootPhase('desktop')).toBe('desktop');
  });
});
