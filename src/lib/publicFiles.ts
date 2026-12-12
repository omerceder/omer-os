import { homepage, projects, resume, seo } from '../content/content.ts';

/**
 * Every file in public/ that content.ts points at (site-root paths such as `/resume.pdf`), so the
 * build can stop when one is missing instead of the live site showing a broken picture or link.
 * Full `https://` addresses are left out: they live elsewhere.
 */
export function contentPublicFiles(): string[] {
  const paths = [
    resume.pdfPath,
    seo.shareImagePath,
    homepage.about.photo?.src,
    ...projects.flatMap((project) => [
      project.screenshot?.src,
      ...(project.caseStudy?.gallery.map((image) => image.src) ?? []),
    ]),
  ];
  return paths.filter((path): path is string => path?.startsWith('/') === true);
}
