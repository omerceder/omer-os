import type { ReactElement } from 'react';

export interface OsLogoProps {
  /** Rendered width and height in px (the art is 12×12 pixels). */
  size: number;
  className?: string;
}

/** The yellow "O" on navy: Start button, boot, splash and screensaver. Decorative. */
export function OsLogo({ size, className }: OsLogoProps): ReactElement {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 12 12"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={className}
    >
      <rect width="12" height="12" fill="#000080" />
      <path
        d="M4 1h4v1h1v1h1v6H9v1H8v1H4v-1H3V9H2V3h1V2h1z M5 3v1H4v4h1v1h2V8h1V4H7V3z"
        fill="#ffff00"
        fillRule="evenodd"
      />
    </svg>
  );
}
