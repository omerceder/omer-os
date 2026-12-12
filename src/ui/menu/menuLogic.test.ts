import { nextEnabledIndex, splitMnemonic } from './menuLogic';

describe('splitMnemonic', () => {
  it('underlines the first matching letter, case-insensitively', () => {
    expect(splitMnemonic('Format', 'o')).toEqual({ before: 'F', letter: 'o', after: 'rmat' });
    expect(splitMnemonic('File', 'f')).toEqual({ before: '', letter: 'F', after: 'ile' });
  });

  it('returns null when there is nothing to underline', () => {
    expect(splitMnemonic('Help', undefined)).toBeNull();
    expect(splitMnemonic('Help', 'z')).toBeNull();
  });
});

describe('nextEnabledIndex', () => {
  const enabled = [false, true, true, false];

  it('moves down and wraps, skipping disabled items', () => {
    expect(nextEnabledIndex(enabled, -1, 'ArrowDown')).toBe(1);
    expect(nextEnabledIndex(enabled, 1, 'ArrowDown')).toBe(2);
    expect(nextEnabledIndex(enabled, 2, 'ArrowDown')).toBe(1);
  });

  it('moves up and wraps', () => {
    expect(nextEnabledIndex(enabled, 1, 'ArrowUp')).toBe(2);
    expect(nextEnabledIndex(enabled, -1, 'ArrowUp')).toBe(2);
  });

  it('jumps to the first and last enabled items', () => {
    expect(nextEnabledIndex(enabled, 2, 'Home')).toBe(1);
    expect(nextEnabledIndex(enabled, 1, 'End')).toBe(2);
  });

  it('returns -1 when every item is disabled', () => {
    expect(nextEnabledIndex([false, false], -1, 'ArrowDown')).toBe(-1);
  });
});
