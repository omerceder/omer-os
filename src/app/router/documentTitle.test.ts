import { projects, SITE_TITLE } from '@/content/content';
import { documentTitleFor } from './documentTitle';

// Reads the featured project from content.ts, so editing the content doesn't break this test.
const featured = projects[0];
if (!featured) throw new Error('content.ts lists no projects');

describe('documentTitleFor', () => {
  it('names the page', () => {
    expect(documentTitleFor({ name: 'home' })).toBe(SITE_TITLE);
    expect(documentTitleFor({ name: 'project', slug: featured.slug })).toBe(
      `${featured.name} — Omer OS`,
    );
    expect(documentTitleFor({ name: 'notFound' })).toBe('Fatal exception 404 — Omer OS');
  });
});
