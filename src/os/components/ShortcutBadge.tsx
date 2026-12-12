import type { ReactElement } from 'react';

/** The little curved arrow on shortcut icons (GitHub, LinkedIn). */
export function ShortcutBadge(): ReactElement {
  return (
    <svg
      width="10"
      height="10"
      viewBox="0 0 5 5"
      aria-hidden="true"
      className="absolute bottom-0 left-0"
    >
      <rect
        x="0.25"
        y="0.25"
        width="4.5"
        height="4.5"
        fill="#ffffff"
        stroke="#000000"
        strokeWidth="0.5"
      />
      <path d="M1.4 3.8V2.2h1.6" fill="none" stroke="#000000" strokeWidth="0.6" />
      <path d="M2.9 1.4l1 .8-1 .8z" fill="#000000" />
    </svg>
  );
}
