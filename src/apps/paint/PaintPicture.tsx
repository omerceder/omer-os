import { memo, type ReactElement } from 'react';
import { paintCaption } from '@/content/content';

/**
 * The pre-drawn picture: a rocket flying to a ringed planet, with
 * `paintCaption` written under it. Copied as drawn; it never changes, so it renders once.
 */
export const PaintPicture = memo(function PaintPicture(): ReactElement {
  return (
    <>
      <g fill="none" strokeLinecap="square">
        <path
          d="M70 200 C 150 120, 250 90, 318 150"
          stroke="#808080"
          strokeWidth="2"
          strokeDasharray="6 6"
        />
        <ellipse
          cx="380"
          cy="200"
          rx="104"
          ry="26"
          stroke="#ff8040"
          strokeWidth="4"
          transform="rotate(-14 380 200)"
        />
        <circle cx="380" cy="200" r="58" fill="#8080ff" stroke="#000080" strokeWidth="3" />
        <path d="M330 190 C 360 176, 400 176, 436 186" stroke="#000080" strokeWidth="3" />
        <path d="M326 214 C 360 226, 404 226, 434 214" stroke="#000080" strokeWidth="3" />
        <circle cx="398" cy="168" r="8" fill="#c0c0ff" stroke="#000080" strokeWidth="2" />
        <path d="M286 236 C 330 258, 420 248, 480 216" stroke="#ff8040" strokeWidth="4" />
        <g transform="translate(96 150) rotate(-32)">
          <path
            d="M0 -14 L40 -14 L60 0 L40 14 L0 14 Z"
            fill="#ffffff"
            stroke="#000000"
            strokeWidth="3"
          />
          <circle cx="36" cy="0" r="6" fill="#00ffff" stroke="#000000" strokeWidth="2" />
          <path
            d="M0 -14 L-12 -26 L8 -14 M0 14 L-12 26 L8 14"
            fill="#ff0000"
            stroke="#000000"
            strokeWidth="3"
          />
          <path d="M-2 -8 L-30 0 L-2 8 Z" fill="#ffff00" stroke="#ff8040" strokeWidth="3" />
        </g>
        <path
          d="M40 40h2v-8h2v8h8v2h-8v8h-2v-8h-8v-2z M470 60h2v-6h2v6h6v2h-6v6h-2v-6h-6v-2z M250 40h2v-5h2v5h5v2h-5v5h-2v-5h-5v-2z"
          fill="#ffcc00"
          stroke="#000000"
          strokeWidth="1"
        />
      </g>
      <text
        x="40"
        y="300"
        fill="#ff0080"
        fontFamily="'Pixelify Sans', monospace"
        fontSize="34"
        fontWeight="700"
        transform="rotate(-4 40 300)"
      >
        {paintCaption}
      </text>
    </>
  );
});
