import { resume, seo } from '@/content/content';
import { contentPublicFiles } from './publicFiles';

describe('contentPublicFiles', () => {
  it('lists the resume PDF and the share image', () => {
    expect(contentPublicFiles()).toEqual(
      expect.arrayContaining([resume.pdfPath, seo.shareImagePath]),
    );
  });

  it('only lists site-root paths', () => {
    for (const path of contentPublicFiles()) expect(path.startsWith('/')).toBe(true);
  });
});
