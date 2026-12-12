import type { ReactElement } from 'react';

export interface CodeSnippetProps {
  fileName: string;
  code: string;
}

/** A green-screen terminal showing one file. */
export function CodeSnippet({ fileName, code }: CodeSnippetProps): ReactElement {
  return (
    <figure className="m-0 mt-12 border-3 border-ridge border-shade">
      <figcaption className="bg-navy px-8 py-2 font-pixel text-13 text-white">
        {fileName}
      </figcaption>
      {/* Long lines scroll sideways; a focusable region lets keyboard users scroll it too. */}
      <pre
        role="region"
        aria-label={`${fileName} source code`}
        // A scrollable region must be focusable (axe: scrollable-region-focusable).
        // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
        tabIndex={0}
        className="m-0 overflow-x-auto bg-black p-12 font-terminal text-18 leading-[1.2] text-site-lime focus-dotted focus-visible:outline-site-lime"
      >
        <code>{code}</code>
      </pre>
    </figure>
  );
}
