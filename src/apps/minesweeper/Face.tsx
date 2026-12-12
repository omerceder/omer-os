import type { ReactElement } from 'react';

export type FaceKind = 'smile' | 'wow' | 'dead' | 'cool';

// The features drawn over the yellow circle.
const FEATURES: Readonly<Record<FaceKind, ReactElement>> = {
  smile: <path d="M5 5h2v2H5z M9 5h2v2H9z M5 10h1v1h4v-1h1v1h-1v1H6v-1H5z" fill="#000000" />,
  wow: <path d="M5 5h2v2H5z M9 5h2v2H9z M7 9h2v3H7z" fill="#000000" />,
  dead: (
    <>
      <path d="M4.5 4.5l2 2M6.5 4.5l-2 2M9.5 4.5l2 2M11.5 4.5l-2 2" stroke="#000000" />
      <path d="M5 11h1v-1h4v1h1v1h-1v-1H6v1H5z" fill="#000000" />
    </>
  ),
  cool: <path d="M3 5h10v1h-1v1H9V6H7v1H4V6H3z M5 10h1v1h4v-1h1v1h-1v1H6v-1H5z" fill="#000000" />,
};

export interface FaceProps {
  kind: FaceKind;
}

/** The smiley on the New game button. Decorative: the button carries the name. */
export function Face({ kind }: FaceProps): ReactElement {
  return (
    <svg width="20" height="20" viewBox="0 0 16 16" shapeRendering="crispEdges" aria-hidden="true">
      <circle cx="8" cy="8" r="6.5" fill="#ffff00" stroke="#000000" />
      {FEATURES[kind]}
    </svg>
  );
}
