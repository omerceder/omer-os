import { projects } from '@/content/content';
import { browserPageFor } from './browserPage';

// Reads the featured project from content.ts, so editing the content doesn't break this test.
const featured = projects[0];
if (!featured) throw new Error('content.ts lists no projects');

describe('browserPageFor', () => {
  it('names the homepage and the case studies', () => {
    expect(browserPageFor({ name: 'home' })).toEqual({
      title: "Omer's Homepage",
      address: 'http://home.omer-os.local/~omer/index.html',
    });
    expect(browserPageFor({ name: 'project', slug: featured.slug })).toEqual({
      title: featured.name,
      address: `http://home.omer-os.local/~omer/projects/${featured.slug}.html`,
    });
  });
});
