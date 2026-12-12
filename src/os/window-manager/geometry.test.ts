import { aboveTaskbar, clampPosition, clampSize, firstScreenBrowserBounds } from './geometry';

describe('clampPosition', () => {
  const size = { width: 400, height: 300 };
  const viewport = { width: 1440, height: 900 };

  it('keeps 80px of the window on screen sideways', () => {
    expect(clampPosition({ x: -1000, y: 10 }, size, viewport).x).toBe(-320);
    expect(clampPosition({ x: 5000, y: 10 }, size, viewport).x).toBe(1360);
  });

  it('never lets the title bar go above the top or too low', () => {
    expect(clampPosition({ x: 0, y: -50 }, size, viewport).y).toBe(0);
    expect(clampPosition({ x: 0, y: 5000 }, size, viewport).y).toBe(830);
  });

  it('leaves positions inside the limits alone', () => {
    expect(clampPosition({ x: 200, y: 100 }, size, viewport)).toEqual({ x: 200, y: 100 });
  });
});

describe('clampSize', () => {
  it('enforces the 300×200 minimum', () => {
    expect(clampSize({ width: 10, height: 10 })).toEqual({ width: 300, height: 200 });
    expect(clampSize({ width: 640, height: 480 })).toEqual({ width: 640, height: 480 });
  });
});

describe('firstScreenBrowserBounds', () => {
  it('matches the design on a 1440×900 screen', () => {
    expect(firstScreenBrowserBounds({ width: 1440, height: 900 })).toEqual({
      x: 270,
      y: 18,
      width: 1120,
      height: 790,
    });
  });

  it('shrinks to fit smaller screens and keeps a gap on the right', () => {
    const bounds = firstScreenBrowserBounds({ width: 1024, height: 700 });
    expect(bounds).toEqual({ x: 140, y: 18, width: 834, height: 624 });
    expect(bounds.x + bounds.width).toBeLessThanOrEqual(1024 - 50);
  });

  it('never gets smaller than 640×420 or further left than 118', () => {
    expect(firstScreenBrowserBounds({ width: 700, height: 400 })).toEqual({
      x: 118,
      y: 18,
      width: 640,
      height: 420,
    });
  });
});

describe('aboveTaskbar', () => {
  it('puts the Run dialog 6px above the taskbar', () => {
    expect(
      aboveTaskbar({ x: 8, y: 600, width: 420, height: 196 }, { width: 1440, height: 900 }).y,
    ).toBe(658);
  });
});
