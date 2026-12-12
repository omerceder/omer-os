import { formatClock, msUntilNextMinute } from './formatClock';

describe('formatClock', () => {
  it.each([
    ['2026-12-10T06:14:00', '6:14 AM'],
    ['2026-12-10T00:05:00', '12:05 AM'],
    ['2026-12-10T12:00:00', '12:00 PM'],
    ['2026-12-10T23:59:59', '11:59 PM'],
  ])('%s reads %s', (iso, expected) => {
    expect(formatClock(new Date(iso))).toBe(expected);
  });
});

describe('msUntilNextMinute', () => {
  it('counts down to the next whole minute', () => {
    expect(msUntilNextMinute(new Date('2026-12-10T06:14:45.500'))).toBe(14_500);
    expect(msUntilNextMinute(new Date('2026-12-10T06:14:00'))).toBe(60_000);
  });
});
