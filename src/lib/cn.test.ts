import { cn } from './cn';

describe('cn', () => {
  it('lets a later bevel replace an earlier one', () => {
    expect(cn('bevel-raised', 'bevel-pressed')).toBe('bevel-pressed');
    expect(cn('bevel-mine-raised', 'bevel-mine-open')).toBe('bevel-mine-open');
  });

  it('treats text-13 as a font size, not a colour', () => {
    expect(cn('text-12 text-black', 'text-13')).toBe('text-black text-13');
  });

  it('keeps px spacing overrides', () => {
    expect(cn('h-32 px-14', 'h-28')).toBe('px-14 h-28');
  });
});
