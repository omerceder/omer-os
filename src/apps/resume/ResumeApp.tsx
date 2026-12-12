import type { ReactElement } from 'react';
import { profile, resume } from '@/content/content';
import { Button, LinkButton, PixelIcon } from '@/ui';
import { ResumeDocument } from './ResumeDocument';

/** Resume.pdf in a document viewer. */
export function ResumeApp(): ReactElement {
  return (
    <div className="flex min-h-0 grow flex-col">
      <div className="flex items-center gap-4 px-6 pt-4 pb-6">
        <LinkButton
          isDefault
          href={resume.pdfPath}
          download={`${profile.name.trim().replace(/\s+/g, '-')}-resume.pdf`}
          className="h-30 gap-6 px-12 text-12 font-bold"
        >
          <PixelIcon kind="doc" size={16} />
          Download PDF
        </LinkButton>
        <Button
          className="flex h-30 items-center gap-6 px-12 text-12"
          // Printing the window would print the whole desktop; the PDF prints cleanly from the
          // browser's own viewer.
          onClick={() => {
            window.open(resume.pdfPath, '_blank', 'noopener,noreferrer');
          }}
        >
          <PixelIcon kind="print" size={16} />
          Print
        </Button>
        <span className="grow" />
        <span className="bg-white px-10 py-4 text-12 bevel-field">100%</span>
      </div>
      <div
        role="region"
        aria-label="Résumé"
        // A scrollable region must be focusable (axe: scrollable-region-focusable).
        // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
        tabIndex={0}
        className="mx-2 mb-2 min-h-0 grow overflow-auto bg-shade px-12 py-20 bevel-field focus-dotted select-text"
      >
        <ResumeDocument />
      </div>
    </div>
  );
}
