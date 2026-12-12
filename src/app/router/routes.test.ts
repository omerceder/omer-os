import { addressForRoute, matchRoute, pathForRoute, routeForAddress } from './routes';

const SLUGS = ['featured-project'];

describe('matchRoute', () => {
  it.each([
    ['/', { name: 'home' }],
    ['/index.html', { name: 'home' }],
    ['/projects/featured-project', { name: 'project', slug: 'featured-project' }],
    ['/projects/featured-project/', { name: 'project', slug: 'featured-project' }],
    ['/projects/unknown', { name: 'notFound' }],
    ['/projects/', { name: 'notFound' }],
    ['/about', { name: 'notFound' }],
    ['/projects/featured-project/extra', { name: 'notFound' }],
  ])('%s', (path, route) => {
    expect(matchRoute(path, SLUGS)).toEqual(route);
  });
});

describe('pathForRoute and addressForRoute', () => {
  it('maps routes to real paths and fake addresses', () => {
    const project = { name: 'project', slug: 'featured-project' } as const;
    expect(pathForRoute({ name: 'home' })).toBe('/');
    expect(pathForRoute(project)).toBe('/projects/featured-project');
    expect(addressForRoute({ name: 'home' })).toBe('http://home.omer-os.local/~omer/index.html');
    expect(addressForRoute(project)).toBe(
      'http://home.omer-os.local/~omer/projects/featured-project.html',
    );
  });
});

describe('routeForAddress', () => {
  it.each([
    ['http://home.omer-os.local/~omer/index.html', { name: 'home' }],
    ['home.omer-os.local', { name: 'home' }],
    ['HOME.OMER-OS.LOCAL/~omer/', { name: 'home' }],
    [
      'http://home.omer-os.local/~omer/projects/featured-project.html',
      { name: 'project', slug: 'featured-project' },
    ],
    ['/projects/featured-project', { name: 'project', slug: 'featured-project' }],
    ['http://home.omer-os.local/~omer/projects/nope.html', { name: 'notFound' }],
    ['https://example.com', { name: 'notFound' }],
    ['format c:', { name: 'notFound' }],
  ])('%s', (address, route) => {
    expect(routeForAddress(address, SLUGS)).toEqual(route);
  });
});
