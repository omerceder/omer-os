export interface Star {
  /** Direction from the centre, in degrees. */
  angle: number;
  size: 2 | 3;
  color: string;
  durationS: number;
  /** Negative, so the field is already full on the first frame. */
  delayS: number;
}

const STAR_COLORS = [
  'var(--color-white)',
  'var(--color-white)',
  'var(--color-white)',
  'var(--color-star-blue)',
  'var(--color-star-yellow)',
] as const;

/**
 * The screensaver's star field, from the design's seeded Park–Miller generator (seed 42), so it is
 * the same on every visit and in screenshots.
 */
export function createStars(count: number, seed = 42): Star[] {
  let state = seed;
  const random = (): number => {
    state = (state * 16807) % 2147483647;
    return (state - 1) / 2147483646;
  };
  return Array.from({ length: count }, () => ({
    angle: Math.round(random() * 360),
    size: random() < 0.8 ? 2 : 3,
    color: STAR_COLORS[Math.floor(random() * STAR_COLORS.length)] ?? 'var(--color-white)',
    durationS: Number((2.2 + random() * 2.6).toFixed(2)),
    delayS: Number((-random() * 4.8).toFixed(2)),
  }));
}
