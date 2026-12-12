import { createStars } from './stars';

describe('createStars', () => {
  it('is deterministic and stays within the design ranges', () => {
    const stars = createStars(80);
    expect(createStars(80)).toEqual(stars);
    expect(stars).toHaveLength(80);
    for (const star of stars) {
      expect(star.angle).toBeGreaterThanOrEqual(0);
      expect(star.angle).toBeLessThanOrEqual(360);
      expect([2, 3]).toContain(star.size);
      expect(star.durationS).toBeGreaterThanOrEqual(2.2);
      expect(star.durationS).toBeLessThanOrEqual(4.8);
      expect(star.delayS).toBeLessThanOrEqual(0);
    }
  });
});
