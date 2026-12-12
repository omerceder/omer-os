/**
 * Boot + splash take about 3 s together. The design's own timings add up to
 * ~6.5 s, so every delay is the design's value times this factor; the order is unchanged.
 */
const SPEED = 0.4;

/** Boot screen: when each self-test line appears, in seconds. */
const BOOT_LINE_DELAYS_S = [0.3, 0.6, 1, 1.3, 1.6, 1.9, 2.3, 2.6, 2.9] as const;
const BOOT_STARTING_DELAY_S = 3.3;

export function bootLineDelayMs(index: number): number {
  const delay = BOOT_LINE_DELAYS_S[index] ?? BOOT_STARTING_DELAY_S;
  return Math.round(delay * SPEED * 1000);
}

export const BOOT_STARTING_DELAY_MS = Math.round(BOOT_STARTING_DELAY_S * SPEED * 1000);
/** The boot screen holds "Starting Omer OS..." briefly, then hands over to the splash. */
export const BOOT_DURATION_MS = BOOT_STARTING_DELAY_MS + 300;

export const SPLASH_BLOCK_COUNT = 18;

/** Splash: block i appears at 0.25 s + i × 0.15 s. */
export function splashBlockDelayMs(index: number): number {
  return Math.round((0.25 + index * 0.15) * SPEED * 1000);
}

export const SPLASH_DURATION_MS = splashBlockDelayMs(SPLASH_BLOCK_COUNT - 1) + 300;
