import type { ReactElement } from 'react';

export interface SkipLinkProps {
  /** Id of the element that takes focus. */
  targetId: string;
}

/**
 * "Skip to content": the first tab stop in a window, hidden until focused. Keyboard users jump
 * past the title bar, toolbar, address bar and bookmarks straight to the page heading.
 */
export function SkipLink({ targetId }: SkipLinkProps): ReactElement {
  return (
    <a
      href={`#${targetId}`}
      onClick={(event) => {
        const target = document.getElementById(targetId);
        if (!target) return;
        event.preventDefault();
        target.focus();
      }}
      className="absolute top-2 left-2 z-10 -translate-y-[200%] bg-face px-8 py-4 text-13 text-black bevel-raised focus-dotted focus:translate-y-0"
    >
      Skip to content
    </a>
  );
}
