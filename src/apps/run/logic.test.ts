import { resolveRunCommand } from './logic';

const SLUGS = ['star-tracker'];

describe('resolveRunCommand', () => {
  it('opens programs by name, with or without .exe', () => {
    expect(resolveRunCommand('winmine.exe', SLUGS)).toEqual({ kind: 'open', app: 'minesweeper' });
    expect(resolveRunCommand('  Mail ', SLUGS)).toEqual({ kind: 'open', app: 'mail' });
  });

  it('navigates to known addresses', () => {
    expect(resolveRunCommand('http://home.omer-os.local/~omer/index.html', SLUGS)).toEqual({
      kind: 'navigate',
      path: '/',
    });
    expect(resolveRunCommand('/projects/star-tracker', SLUGS)).toEqual({
      kind: 'navigate',
      path: '/projects/star-tracker',
    });
  });

  it('sends anything else to the blue screen', () => {
    expect(resolveRunCommand('http://home.omer-os.local/secret.html', SLUGS)).toEqual({
      kind: 'navigate',
      path: '/404',
    });
    expect(resolveRunCommand('format c:', SLUGS)).toEqual({ kind: 'navigate', path: '/404' });
  });
});
