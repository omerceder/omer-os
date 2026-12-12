import { shouldLoadAnalytics } from './analytics';

describe('shouldLoadAnalytics', () => {
  it('loads on the deployed site only', () => {
    expect(shouldLoadAnalytics('omerceder.dev', true)).toBe(true);
    expect(shouldLoadAnalytics('localhost', true)).toBe(false);
    expect(shouldLoadAnalytics('127.0.0.1', true)).toBe(false);
    expect(shouldLoadAnalytics('omerceder.dev', false)).toBe(false);
  });
});
