import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath, URL } from 'node:url';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';
import {
  caseStudyPages,
  NOT_FOUND_META,
  renderHeadTags,
  renderManifest,
  renderNoscript,
  renderRobots,
  renderSitemap,
  type PageMeta,
} from './src/lib/pageMeta.ts';
import { contentPublicFiles } from './src/lib/publicFiles.ts';

const PAGE_META_START = '<!-- page-meta:start -->';
const PAGE_META_END = '<!-- page-meta:end -->';

/** Swaps the head tags between the markers for another page's. */
function withPageMeta(html: string, page: PageMeta, extraTags = ''): string {
  const start = html.indexOf(PAGE_META_START) + PAGE_META_START.length;
  const end = html.indexOf(PAGE_META_END);
  return `${html.slice(0, start)}\n    ${renderHeadTags(page)}${extraTags}\n    ${html.slice(end)}`;
}

/**
 * Fills index.html's placeholders with the title, icons, share tags, search data and the
 * no-JavaScript fallback, all from content.ts. The build also writes robots.txt, sitemap.xml and
 * the web manifest, plus a copy of the page per case study (so a shared case-study link shows
 * that project) and a 404.html with `noindex`, which the host serves for unknown addresses.
 */
function pageMeta(): Plugin {
  return {
    name: 'omer-os-page-meta',
    enforce: 'post',
    transformIndexHtml: (html) =>
      html
        .replace(
          /<!-- page-meta:.*?-->/,
          `${PAGE_META_START}\n    ${renderHeadTags()}\n    ${PAGE_META_END}`,
        )
        .replace(/<!-- noscript:.*?-->/, renderNoscript()),
    generateBundle(_options, bundle) {
      const sitemap = renderSitemap();
      if (sitemap) this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: sitemap });
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: renderRobots() });
      this.emitFile({ type: 'asset', fileName: 'site.webmanifest', source: renderManifest() });

      const index = bundle['index.html'];
      if (index?.type !== 'asset' || typeof index.source !== 'string') {
        this.error('index.html is missing from the bundle, so the page copies cannot be made.');
      }
      for (const page of caseStudyPages()) {
        this.emitFile({
          type: 'asset',
          fileName: `${page.path.slice(1)}.html`,
          source: withPageMeta(index.source, page),
        });
      }
      this.emitFile({
        type: 'asset',
        fileName: '404.html',
        source: withPageMeta(
          index.source,
          NOT_FOUND_META,
          '\n    <meta name="robots" content="noindex" />',
        ),
      });
    },
  };
}

/**
 * Stops a build whose content.ts points at a picture or PDF that isn't in public/, so a typo or
 * a forgotten upload fails the deploy instead of shipping a broken link.
 */
function checkContentFiles(): Plugin {
  return {
    name: 'omer-os-content-files',
    apply: 'build',
    buildStart() {
      const missing = contentPublicFiles().filter(
        (path) => !existsSync(fileURLToPath(new URL(`./public${path}`, import.meta.url))),
      );
      if (missing.length > 0) {
        this.error(
          `content.ts points at files that aren't in public/: ${missing.join(', ')}. ` +
            'Add the files, or fix the paths in src/content/content.ts.',
        );
      }
    },
  };
}

interface VercelHeaderRule {
  source: string;
  headers: { key: string; value: string }[];
}

function isHeaderRule(value: unknown): value is VercelHeaderRule {
  return (
    typeof value === 'object' &&
    value !== null &&
    'source' in value &&
    'headers' in value &&
    Array.isArray(value.headers)
  );
}

/**
 * The headers vercel.json sends on every page (CSP and friends), so `npm run preview`, and the
 * e2e tests that run against it, behave like the live site: a CSP violation fails the
 * clean-console test instead of surfacing in production.
 */
function vercelPageHeaders(): Record<string, string> {
  const config: unknown = JSON.parse(
    readFileSync(new URL('./vercel.json', import.meta.url), 'utf8'),
  );
  if (typeof config !== 'object' || config === null || !('headers' in config)) return {};
  const rules = Array.isArray(config.headers) ? config.headers.filter(isHeaderRule) : [];
  const everyPage = rules.find((rule) => rule.source === '/(.*)');
  return Object.fromEntries((everyPage?.headers ?? []).map(({ key, value }) => [key, value]));
}

export default defineConfig({
  plugins: [react(), tailwindcss(), pageMeta(), checkContentFiles()],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  preview: { headers: vercelPageHeaders() },
  server: {
    // Local notes and reference material are never part of the app.
    watch: { ignored: ['**/local/**'] },
  },
});
