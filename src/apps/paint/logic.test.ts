import {
  canvasPoint,
  isDrawingTool,
  stamp,
  strokeBetween,
  strokeColour,
  WHITE_INDEX,
} from './logic';

describe('paint tools', () => {
  it('draws squares of the tool width centred on the point', () => {
    expect(stamp('pencil', [10, 10])).toBe('M9 9h2v2h-2z');
    expect(stamp('brush', [10, 10])).toBe('M7 7h6v6h-6z');
    expect(stamp('eraser', [10, 10])).toBe('M3 3h14v14h-14z');
  });

  it('sprays seven single pixels', () => {
    expect(stamp('spray', [50, 50], () => 0.5).match(/h1v1h-1z/g)).toHaveLength(7);
  });

  it('fills the gap between two pointer positions', () => {
    expect(strokeBetween('pencil', [0, 0], [10, 0]).match(/M/g)).toHaveLength(10);
  });

  it('erases with white, and only four tools draw', () => {
    expect(strokeColour('eraser', 3)).toBe(WHITE_INDEX);
    expect(strokeColour('pencil', 3)).toBe(3);
    expect(isDrawingTool('spray')).toBe(true);
    expect(isDrawingTool('fill')).toBe(false);
  });

  it('maps the pointer into canvas pixels at any display size', () => {
    expect(canvasPoint(110, 60, { left: 100, top: 50, width: 260, height: 165 })).toEqual([20, 20]);
  });
});
