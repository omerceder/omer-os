import {
  canGoBack,
  canGoForward,
  FIRST_POSITION,
  moveToIndex,
  pushPosition,
  readEntryIndex,
} from './historyPosition';

describe('history position', () => {
  it('starts with nowhere to go', () => {
    expect(canGoBack(FIRST_POSITION)).toBe(false);
    expect(canGoForward(FIRST_POSITION)).toBe(false);
  });

  it('push, back, forward, then a push drops the forward entries', () => {
    const twoPages = pushPosition(pushPosition(FIRST_POSITION));
    expect(twoPages).toEqual({ index: 2, length: 3 });

    const back = moveToIndex(twoPages, 1);
    expect(canGoBack(back)).toBe(true);
    expect(canGoForward(back)).toBe(true);

    const branched = pushPosition(back);
    expect(branched).toEqual({ index: 2, length: 3 });
    expect(canGoForward(branched)).toBe(false);
  });

  it('reads only our own index from history.state', () => {
    expect(readEntryIndex({ omerOsIndex: 3 })).toBe(3);
    expect(readEntryIndex(null)).toBeNull();
    expect(readEntryIndex({ omerOsIndex: -1 })).toBeNull();
    expect(readEntryIndex({ omerOsIndex: '2' })).toBeNull();
    expect(readEntryIndex('x')).toBeNull();
  });
});
