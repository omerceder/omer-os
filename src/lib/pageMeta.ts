/**
 * The tags and no-JavaScript fallback that index.html gets at build time, made
 * from content.ts so the copy lives in one place. Relative imports: vite.config.ts loads this
 * before the `@/` alias exists.
 */
import { mail, osName, profile, projects, resume, seo, SITE_TITLE } from '../content/content.ts';

const ESCAPES: Readonly<Record<string, string>> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
};

export function escapeHtml(text: string): string {
  return text.replace(/[&<>"']/g, (char) => ESCAPES[char] ?? char);
}

function meta(attribute: 'name' | 'property', key: string, value: string): string {
  return `<meta ${attribute}="${key}" content="${escapeHtml(value)}" />`;
}

/**
 * Until content.ts has the live address (it starts as a placeholder), tags that need an
 * absolute URL are left out: an invalid canonical or sitemap address costs SEO points.
 */
export function hasSiteUrl(siteUrl: string = seo.siteUrl): boolean {
  return URL.canParse(siteUrl);
}

/** What one page's share tags say. */
export interface PageMeta {
  title: string;
  description: string;
  /** The page's path on the site, e.g. `/` or `/projects/<slug>`. */
  path: string;
}

/** The homepage's tags; also what the app shell and the 404 page start with. */
export const HOME_META: PageMeta = { title: SITE_TITLE, description: seo.description, path: '/' };

/** 404.html, which the host serves (with a 404 status) for any address that isn't a page. */
export const NOT_FOUND_META: PageMeta = {
  title: `Fatal exception 404 — ${osName}`,
  description: seo.description,
  path: '/404',
};

/** One page per case study, so a shared case-study link previews that project. */
export function caseStudyPages(): readonly PageMeta[] {
  return projects.flatMap((project) =>
    project.caseStudy
      ? [
          {
            title: `${project.name} — ${osName}`,
            description: project.description,
            path: `/projects/${project.slug}`,
          },
        ]
      : [],
  );
}

/** The browser-tab, bookmark and home-screen icons (made by `npm run icons`). */
function iconLinks(): string[] {
  return [
    '<link rel="icon" href="/favicon.ico" sizes="48x48" />',
    '<link rel="icon" type="image/svg+xml" href="/favicon.svg" />',
    '<link rel="apple-touch-icon" href="/apple-touch-icon.png" />',
    '<link rel="manifest" href="/site.webmanifest" />',
  ];
}

/**
 * Who the site is about, for search engines (schema.org Person). The address and picture need
 * the live address, so they wait for it like the canonical link.
 */
export function renderPersonJsonLd(): string {
  const isLive = hasSiteUrl();
  const person = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name,
    jobTitle: profile.jobTitle,
    email: `mailto:${profile.email}`,
    sameAs: [profile.githubUrl, profile.linkedinUrl].filter((url) => URL.canParse(url)),
    ...(isLive ? { url: `${seo.siteUrl}/`, image: `${seo.siteUrl}${seo.shareImagePath}` } : {}),
  };
  // `<` escaped so no value can close the script element early.
  const json = JSON.stringify(person).replace(/</g, '\\u003c');
  return `<script type="application/ld+json">${json}</script>`;
}

/** `<title>`, description, icons, Open Graph and Twitter tags, and the Person data. */
export function renderHeadTags(page: PageMeta = HOME_META): string {
  const isLive = hasSiteUrl();
  const imageUrl = `${isLive ? seo.siteUrl : ''}${seo.shareImagePath}`;
  const pageUrl = `${seo.siteUrl}${page.path}`;
  return [
    `<title>${escapeHtml(page.title)}</title>`,
    meta('name', 'description', page.description),
    ...iconLinks(),
    ...(isLive
      ? [
          `<link rel="canonical" href="${escapeHtml(pageUrl)}" />`,
          meta('property', 'og:url', pageUrl),
        ]
      : []),
    meta('property', 'og:type', 'website'),
    meta('property', 'og:site_name', osName),
    meta('property', 'og:title', page.title),
    meta('property', 'og:description', page.path === '/' ? seo.shareDescription : page.description),
    meta('property', 'og:image', imageUrl),
    meta('property', 'og:image:width', '1200'),
    meta('property', 'og:image:height', '630'),
    meta('property', 'og:image:alt', seo.shareImageAlt),
    meta('name', 'twitter:card', 'summary_large_image'),
    meta('name', 'twitter:title', page.title),
    meta(
      'name',
      'twitter:description',
      page.path === '/' ? seo.shareDescription : page.description,
    ),
    meta('name', 'twitter:image', imageUrl),
    renderPersonJsonLd(),
  ].join('\n    ');
}

/** The web app manifest: name, colours and icons for "Add to home screen". */
export function renderManifest(): string {
  const manifest = {
    name: SITE_TITLE,
    short_name: osName,
    description: seo.description,
    start_url: '/',
    display: 'standalone',
    background_color: '#008080',
    theme_color: '#008080',
    icons: [
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
  };
  return `${JSON.stringify(manifest, null, 2)}\n`;
}

/** Name, role, links and e-mail for crawlers and visitors without JavaScript. */
export function renderNoscript(): string {
  const link = (href: string, label: string): string =>
    `<a href="${escapeHtml(href)}">${escapeHtml(label)}</a>`;
  return `<noscript>
      <main>
        <h1>${escapeHtml(profile.name)}</h1>
        <p>${escapeHtml(seo.role)}</p>
        <p>${escapeHtml(seo.description)}</p>
        <ul>
          <li>E-mail: ${link(`mailto:${profile.email}?body=${encodeURIComponent(mail.starterMessage)}`, profile.email)}</li>
          <li>${link(profile.githubUrl, 'GitHub')}</li>
          <li>${link(profile.linkedinUrl, 'LinkedIn')}</li>
          <li>${link(resume.pdfPath, 'Résumé (PDF)')}</li>
        </ul>
        <p>${escapeHtml(seo.noscriptNote)}</p>
      </main>
    </noscript>`;
}

/** Every real page: the homepage and each case study. Empty until the live address is set. */
export function renderSitemap(): string | null {
  if (!hasSiteUrl()) return null;
  const paths = [HOME_META, ...caseStudyPages()].map((page) => page.path);
  const urls = paths.map((path) => `  <url><loc>${escapeHtml(seo.siteUrl + path)}</loc></url>`);
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>
`;
}

export function renderRobots(): string {
  const sitemap = hasSiteUrl() ? `\nSitemap: ${seo.siteUrl}/sitemap.xml\n` : '';
  return `User-agent: *\nAllow: /\n${sitemap}`;
}
