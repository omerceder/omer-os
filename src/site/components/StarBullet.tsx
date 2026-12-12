import type { ReactElement } from 'react';

/** The orange pixel star before each section heading. */
export function StarBullet(): ReactElement {
  return (
    <svg width="21" height="21" viewBox="0 0 7 7" shapeRendering="crispEdges" aria-hidden="true">
      <path d="M3 0h1v2h1v1h2v1H5v1H4v2H3V5H2V4H0V3h2V2h1z" fill="#ff9900" />
    </svg>
  );
}
