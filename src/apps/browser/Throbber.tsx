import type { ReactElement } from 'react';

/**
 * StarSurfer's animated logo: a planet with a comet that flies past
 * three times. Remount it (change its `key`) to replay the comet when a page loads.
 */
export function Throbber(): ReactElement {
  return (
    <div
      aria-hidden="true"
      className="relative size-44 shrink-0 overflow-hidden bg-throbber-sky bevel-field"
    >
      <svg
        width="44"
        height="44"
        viewBox="0 0 22 22"
        shapeRendering="crispEdges"
        className="absolute inset-0"
      >
        <path
          d="M3 4h1v1H3z M17 3h1v1h-1z M18 16h1v1h-1z M4 17h1v1H4z M9 3h1v1H9z"
          fill="#ffffff"
        />
        <circle cx="11" cy="12" r="5" fill="#3a5ad6" />
        <path d="M8 10h2v1h1v2H9v-1H8z M12 13h2v1h1v1h-2z" fill="#3fd06a" />
        <path d="M3 16L19 9" stroke="#ffcc00" strokeWidth="1.2" />
      </svg>
      <span className="absolute top-18 left-12 h-8 w-20 animate-comet">
        <span className="mt-3 block h-2 w-20 -rotate-37 comet-tail" />
      </span>
    </div>
  );
}
