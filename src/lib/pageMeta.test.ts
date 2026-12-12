import { profile, projects, SITE_TITLE } from '@/content/content';
import {
  caseStudyPages,
  escapeHtml,
  hasSiteUrl,
  renderHeadTags,
  renderManifest,
  renderNoscript,
  renderPersonJsonLd,
  renderSitemap,
} from './pageMeta';

describe('page meta', () => {
  it('knows a placeholder address from a live one', () => {
    expect(hasSiteUrl('https://[your-domain]')).toBe(false);
    expect(hasSiteUrl('https://omer.dev')).toBe(true);
  });

  it('leaves out absolute-URL tags and the sitemap while the address is a placeholder', () => {
    if (hasSiteUrl()) return;
    expect(renderSitemap()).toBeNull();
    expect(renderHeadTags()).not.toContain('canonical');
    expect(renderHeadTags()).toContain('<meta property="og:image" content="/og-image.png" />');
  });

  it('escapes text for HTML', () => {
    expect(escapeHtml(`<a href="x">Tom & Jerry's</a>`)).toBe(
      '&lt;a href=&quot;x&quot;&gt;Tom &amp; Jerry&#39;s&lt;/a&gt;',
    );
  });

  it('writes the large-image share card', () => {
    expect(renderHeadTags()).toContain(
      '<meta name="twitter:card" content="summary_large_image" />',
    );
  });

  it('gives visitors without JavaScript the essentials', () => {
    const html = renderNoscript();
    expect(html).toContain(`mailto:${profile.email}`);
    expect(html).toContain(profile.githubUrl);
    expect(html).toContain('/resume.pdf');
  });

  it('builds the title from the name and job title in content.ts', () => {
    expect(SITE_TITLE).toContain(`${profile.name}, ${profile.jobTitle}`);
    expect(renderHeadTags()).toContain(`<title>${escapeHtml(SITE_TITLE)}</title>`);
  });

  it('links the icons and the manifest', () => {
    const tags = renderHeadTags();
    expect(tags).toContain('href="/favicon.ico"');
    expect(tags).toContain('<link rel="apple-touch-icon" href="/apple-touch-icon.png" />');
    expect(tags).toContain('<link rel="manifest" href="/site.webmanifest" />');
    const manifest: unknown = JSON.parse(renderManifest());
    expect(manifest).toMatchObject({
      theme_color: '#008080',
      icons: [{ sizes: '192x192' }, { sizes: '512x512' }],
    });
  });

  it('describes the person for search engines, without an address until there is one', () => {
    const jsonLd = renderPersonJsonLd();
    const data: unknown = JSON.parse(
      jsonLd.replace('<script type="application/ld+json">', '').replace('</script>', ''),
    );
    expect(data).toMatchObject({
      '@type': 'Person',
      name: profile.name,
      jobTitle: profile.jobTitle,
    });
    if (!hasSiteUrl()) expect(data).not.toHaveProperty('url');
  });

  it('gives each case study its own title and description', () => {
    const withCaseStudy = projects.filter((project) => project.caseStudy);
    expect(caseStudyPages()).toHaveLength(withCaseStudy.length);
    const [first] = caseStudyPages();
    if (!first) return;
    const tags = renderHeadTags(first);
    expect(tags).toContain(`<title>${escapeHtml(first.title)}</title>`);
    expect(tags).toContain(`content="${escapeHtml(first.description)}"`);
  });
});
