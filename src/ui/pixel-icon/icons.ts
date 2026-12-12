// Pixel-art icons, one entry per kind, ported 1:1 from the design.
// Every icon is drawn on a 16×16 grid; PixelIcon scales it to 16, 24, 32 or 64 px.

import type { IconShape } from './types';

export const ICON_KINDS = [
  'pc',
  'star',
  'mail',
  'doc',
  'terminal',
  'idcard',
  'trash',
  'folder',
  'programs',
  'settings',
  'info',
  'run',
  'power',
  'mine',
  'paint',
  'fdd',
  'hdd',
  'cd',
  'screensaver',
  'network',
  'desktop',
  'back',
  'forward',
  'home',
  'reload',
  'search',
  'print',
  'stop',
  'lock',
  'hourglass',
  'image',
  'send',
  'cut',
  'copy',
  'paste',
  'undo',
  'attach',
  'addressbook',
  'check',
  'select',
  'lasso',
  'eraser',
  'fill',
  'picker',
  'pencil',
  'brush',
  'spray',
  'text',
  'line',
  'curve',
  'rect',
  'poly',
  'ellipse',
  'rrect',
] as const;

export type IconKind = (typeof ICON_KINDS)[number];

export const ICON_SHAPES: Readonly<Record<IconKind, IconShape>> = {
  pc: {
    isCrisp: true,
    elements: [
      {
        tag: 'rect',
        attrs: { x: 2.5, y: 1.5, width: 11, height: 9, fill: '#c0c0c0', stroke: '#000' },
      },
      { tag: 'rect', attrs: { x: 4, y: 3, width: 8, height: 6, fill: '#008080' } },
      {
        tag: 'rect',
        attrs: { x: 3.5, y: 11.5, width: 9, height: 3, fill: '#c0c0c0', stroke: '#000' },
      },
      { tag: 'path', attrs: { d: 'M9 13.5h2', stroke: '#00c000' } },
    ],
  },
  star: {
    isCrisp: true,
    elements: [
      { tag: 'circle', attrs: { cx: 8, cy: 9, r: 5.5, fill: '#2a3fb8', stroke: '#000' } },
      { tag: 'path', attrs: { d: 'M5 7h2v1h1v2H6V9H5z M9 10h2v1h1v1h-2v-1H9z', fill: '#3fd06a' } },
      { tag: 'path', attrs: { d: 'M1 13.5L15 5.5', stroke: '#ffcc00', strokeWidth: 1.4 } },
      { tag: 'rect', attrs: { x: 11, y: 0, width: 1, height: 3, fill: '#ffe9a8' } },
      { tag: 'rect', attrs: { x: 10, y: 1, width: 3, height: 1, fill: '#ffe9a8' } },
    ],
  },
  mail: {
    isCrisp: true,
    elements: [
      {
        tag: 'rect',
        attrs: { x: 1.5, y: 3.5, width: 13, height: 9, fill: '#fff', stroke: '#000' },
      },
      {
        tag: 'path',
        attrs: {
          d: 'M2 4.5h1M3 5.5h1M4 6.5h1M5 7.5h1M6 8.5h1M7 9.5h2M9 8.5h1M10 7.5h1M11 6.5h1M12 5.5h1M13 4.5h1',
          stroke: '#000',
        },
      },
      { tag: 'rect', attrs: { x: 11, y: 9, width: 3, height: 3, fill: '#d00000' } },
    ],
  },
  doc: {
    isCrisp: true,
    elements: [
      { tag: 'path', attrs: { d: 'M3.5 1.5h6l3 3v10h-9z', fill: '#fff', stroke: '#000' } },
      { tag: 'path', attrs: { d: 'M9.5 1.5v3h3', fill: 'none', stroke: '#000' } },
      { tag: 'path', attrs: { d: 'M5 7.5h6M5 9.5h6M5 11.5h4', stroke: '#000080' } },
    ],
  },
  terminal: {
    isCrisp: true,
    elements: [
      {
        tag: 'rect',
        attrs: { x: 1.5, y: 2.5, width: 13, height: 11, fill: '#000', stroke: '#808080' },
      },
      { tag: 'rect', attrs: { x: 2, y: 3, width: 12, height: 2, fill: '#000080' } },
      { tag: 'path', attrs: { d: 'M4 7.5h1M5 8.5h1M4 9.5h1M7 10.5h4', stroke: '#00ff00' } },
    ],
  },
  idcard: {
    isCrisp: true,
    elements: [
      {
        tag: 'rect',
        attrs: { x: 1.5, y: 3.5, width: 13, height: 9, fill: '#fff', stroke: '#000' },
      },
      { tag: 'rect', attrs: { x: 3, y: 5, width: 4, height: 3, fill: '#000080' } },
      { tag: 'rect', attrs: { x: 3, y: 8, width: 4, height: 3, fill: '#1084d0' } },
      { tag: 'path', attrs: { d: 'M8 5.5h5M8 7.5h5M8 9.5h3', stroke: '#000' } },
    ],
  },
  trash: {
    isCrisp: true,
    elements: [
      { tag: 'path', attrs: { d: 'M3 3.5h10M6 2.5h4', stroke: '#000' } },
      { tag: 'path', attrs: { d: 'M4.5 4.5h7v10h-7z', fill: '#dfdfdf', stroke: '#000' } },
      { tag: 'path', attrs: { d: 'M6.5 6v7M9.5 6v7', stroke: '#808080' } },
    ],
  },
  folder: {
    isCrisp: true,
    elements: [
      { tag: 'path', attrs: { d: 'M1.5 3.5h5l1 2h7v8h-13z', fill: '#ffd966', stroke: '#000' } },
      { tag: 'path', attrs: { d: 'M2 6.5h12', stroke: '#fff4c2' } },
    ],
  },
  programs: {
    isCrisp: true,
    elements: [
      { tag: 'path', attrs: { d: 'M1.5 3.5h5l1 2h7v8h-13z', fill: '#ffd966', stroke: '#000' } },
      {
        tag: 'rect',
        attrs: { x: 5.5, y: 7.5, width: 6, height: 4, fill: '#fff', stroke: '#000080' },
      },
      { tag: 'rect', attrs: { x: 6, y: 8, width: 5, height: 1, fill: '#000080' } },
    ],
  },
  settings: {
    isCrisp: true,
    elements: [
      {
        tag: 'rect',
        attrs: { x: 2.5, y: 2.5, width: 11, height: 11, fill: '#c0c0c0', stroke: '#000' },
      },
      { tag: 'path', attrs: { d: 'M5.5 4v8M8.5 4v8M11.5 4v8', stroke: '#404040' } },
      { tag: 'rect', attrs: { x: 4, y: 9, width: 3, height: 2, fill: '#000080' } },
      { tag: 'rect', attrs: { x: 7, y: 5, width: 3, height: 2, fill: '#000080' } },
      { tag: 'rect', attrs: { x: 10, y: 7, width: 3, height: 2, fill: '#000080' } },
    ],
  },
  info: {
    isCrisp: true,
    elements: [
      { tag: 'circle', attrs: { cx: 8, cy: 8, r: 6.5, fill: '#1084d0', stroke: '#000' } },
      { tag: 'rect', attrs: { x: 7, y: 4, width: 2, height: 2, fill: '#fff' } },
      { tag: 'rect', attrs: { x: 7, y: 7, width: 2, height: 5, fill: '#fff' } },
    ],
  },
  run: {
    isCrisp: true,
    elements: [
      {
        tag: 'rect',
        attrs: { x: 1.5, y: 2.5, width: 13, height: 11, fill: '#fff', stroke: '#000' },
      },
      { tag: 'rect', attrs: { x: 2, y: 3, width: 12, height: 2, fill: '#000080' } },
      { tag: 'path', attrs: { d: 'M4 8h4V6l4 3-4 3v-2H4z', fill: '#00a000' } },
    ],
  },
  power: {
    isCrisp: true,
    elements: [
      {
        tag: 'rect',
        attrs: { x: 1.5, y: 1.5, width: 13, height: 13, fill: '#c0c0c0', stroke: '#000' },
      },
      {
        tag: 'path',
        attrs: {
          d: 'M5.2 5.6A4 4 0 1 0 10.8 5.6',
          fill: 'none',
          stroke: '#c00000',
          strokeWidth: 1.6,
        },
      },
      { tag: 'path', attrs: { d: 'M8 3v5', stroke: '#c00000', strokeWidth: 1.6 } },
    ],
  },
  mine: {
    isCrisp: true,
    elements: [
      { tag: 'path', attrs: { d: 'M8 1.5v13M1.5 8h13M3.5 3.5l9 9M12.5 3.5l-9 9', stroke: '#000' } },
      { tag: 'circle', attrs: { cx: 8, cy: 8, r: 4, fill: '#000' } },
      { tag: 'rect', attrs: { x: 6, y: 6, width: 2, height: 2, fill: '#fff' } },
    ],
  },
  paint: {
    isCrisp: true,
    elements: [
      {
        tag: 'path',
        attrs: {
          d: 'M8 2.5c-3.5 0-6 2.3-6 5.2 0 2.8 2.2 5.3 5 5.3 1 0 1.3-.7 1-1.4-.4-.9.2-1.6 1.1-1.6H11c2 0 3.5-1.3 3.5-3C14.5 4.5 11.6 2.5 8 2.5z',
          fill: '#ffe0b0',
          stroke: '#000',
        },
      },
      { tag: 'rect', attrs: { x: 4, y: 6, width: 2, height: 2, fill: '#d00000' } },
      { tag: 'rect', attrs: { x: 7, y: 4, width: 2, height: 2, fill: '#0000d0' } },
      { tag: 'rect', attrs: { x: 10, y: 5, width: 2, height: 2, fill: '#00a000' } },
      { tag: 'rect', attrs: { x: 4, y: 9, width: 2, height: 2, fill: '#e0c000' } },
    ],
  },
  fdd: {
    isCrisp: true,
    elements: [
      {
        tag: 'rect',
        attrs: { x: 1.5, y: 5.5, width: 13, height: 6, fill: '#c0c0c0', stroke: '#000' },
      },
      { tag: 'rect', attrs: { x: 4, y: 7, width: 8, height: 1, fill: '#000' } },
      { tag: 'rect', attrs: { x: 11, y: 9, width: 2, height: 1, fill: '#808080' } },
      { tag: 'path', attrs: { d: 'M2 12.5h12', stroke: '#808080' } },
    ],
  },
  hdd: {
    isCrisp: true,
    elements: [
      {
        tag: 'rect',
        attrs: { x: 1.5, y: 5.5, width: 13, height: 6, fill: '#c0c0c0', stroke: '#000' },
      },
      { tag: 'rect', attrs: { x: 3, y: 8, width: 2, height: 1, fill: '#00c000' } },
      { tag: 'path', attrs: { d: 'M7 8.5h6', stroke: '#808080' } },
      { tag: 'path', attrs: { d: 'M2 12.5h12', stroke: '#808080' } },
    ],
  },
  cd: {
    isCrisp: true,
    elements: [
      { tag: 'circle', attrs: { cx: 8, cy: 8, r: 6, fill: '#e4e4ff', stroke: '#000' } },
      { tag: 'path', attrs: { d: 'M4 6l2 1M10 9l2 1M5 11l2-1', stroke: '#a0a0ff' } },
      { tag: 'circle', attrs: { cx: 8, cy: 8, r: 1.5, fill: '#fff', stroke: '#000' } },
    ],
  },
  screensaver: {
    isCrisp: true,
    elements: [
      {
        tag: 'rect',
        attrs: { x: 1.5, y: 1.5, width: 13, height: 10, fill: '#c0c0c0', stroke: '#000' },
      },
      { tag: 'rect', attrs: { x: 3, y: 3, width: 10, height: 7, fill: '#000' } },
      { tag: 'rect', attrs: { x: 5, y: 4, width: 1, height: 1, fill: '#fff' } },
      { tag: 'rect', attrs: { x: 9, y: 6, width: 1, height: 1, fill: '#ffff66' } },
      { tag: 'rect', attrs: { x: 11, y: 4, width: 1, height: 1, fill: '#9fd0ff' } },
      { tag: 'rect', attrs: { x: 6, y: 8, width: 1, height: 1, fill: '#fff' } },
      {
        tag: 'rect',
        attrs: { x: 4.5, y: 12.5, width: 7, height: 2, fill: '#c0c0c0', stroke: '#000' },
      },
    ],
  },
  network: {
    isCrisp: true,
    elements: [
      {
        tag: 'rect',
        attrs: { x: 1.5, y: 1.5, width: 7, height: 5, fill: '#c0c0c0', stroke: '#000' },
      },
      { tag: 'rect', attrs: { x: 3, y: 3, width: 4, height: 2, fill: '#008080' } },
      {
        tag: 'rect',
        attrs: { x: 7.5, y: 8.5, width: 7, height: 5, fill: '#c0c0c0', stroke: '#000' },
      },
      { tag: 'rect', attrs: { x: 9, y: 10, width: 4, height: 2, fill: '#008080' } },
      { tag: 'path', attrs: { d: 'M5 7v4h2.5', stroke: '#000', fill: 'none' } },
    ],
  },
  desktop: {
    isCrisp: true,
    elements: [
      {
        tag: 'rect',
        attrs: { x: 1.5, y: 2.5, width: 13, height: 10, fill: '#008080', stroke: '#000' },
      },
      { tag: 'rect', attrs: { x: 3, y: 4, width: 2, height: 2, fill: '#fff' } },
      { tag: 'rect', attrs: { x: 3, y: 8, width: 2, height: 2, fill: '#ffd966' } },
      { tag: 'rect', attrs: { x: 1, y: 13, width: 14, height: 2, fill: '#c0c0c0' } },
    ],
  },
  back: {
    isCrisp: true,
    elements: [
      { tag: 'path', attrs: { d: 'M2.5 8L7.5 3v3h6v4h-6v3z', fill: '#00a000', stroke: '#000' } },
    ],
  },
  forward: {
    isCrisp: true,
    elements: [
      { tag: 'path', attrs: { d: 'M13.5 8L8.5 3v3h-6v4h6v3z', fill: '#00a000', stroke: '#000' } },
    ],
  },
  home: {
    isCrisp: true,
    elements: [
      { tag: 'path', attrs: { d: 'M8 2.5L2.5 7.5h2v6h7v-6h2z', fill: '#ffd966', stroke: '#000' } },
      { tag: 'rect', attrs: { x: 7, y: 10, width: 2, height: 3, fill: '#a0522d' } },
    ],
  },
  reload: {
    isCrisp: true,
    elements: [
      {
        tag: 'path',
        attrs: { d: 'M12.5 6A5 5 0 1 0 13 9.5', fill: 'none', stroke: '#000080', strokeWidth: 2 },
      },
      { tag: 'path', attrs: { d: 'M10 2h5v5z', fill: '#000080' } },
    ],
  },
  search: {
    isCrisp: true,
    elements: [
      { tag: 'circle', attrs: { cx: 6.5, cy: 6.5, r: 4, fill: '#cfe8ff', stroke: '#000' } },
      { tag: 'path', attrs: { d: 'M9.5 9.5l4.5 4.5', stroke: '#000', strokeWidth: 2 } },
    ],
  },
  print: {
    isCrisp: true,
    elements: [
      { tag: 'rect', attrs: { x: 4.5, y: 1.5, width: 7, height: 5, fill: '#fff', stroke: '#000' } },
      {
        tag: 'rect',
        attrs: { x: 1.5, y: 6.5, width: 13, height: 6, fill: '#c0c0c0', stroke: '#000' },
      },
      {
        tag: 'rect',
        attrs: { x: 4.5, y: 10.5, width: 7, height: 4, fill: '#fff', stroke: '#000' },
      },
      { tag: 'rect', attrs: { x: 12, y: 8, width: 1, height: 1, fill: '#00c000' } },
    ],
  },
  stop: {
    isCrisp: true,
    elements: [
      {
        tag: 'path',
        attrs: { d: 'M5.5 1.5h5l4 4v5l-4 4h-5l-4-4v-5z', fill: '#d00000', stroke: '#000' },
      },
      { tag: 'path', attrs: { d: 'M4 8h8', stroke: '#fff', strokeWidth: 2 } },
    ],
  },
  // Not in the design: Omer Mail's "sending" state asks for an hourglass.
  hourglass: {
    isCrisp: true,
    elements: [
      {
        tag: 'path',
        attrs: {
          d: 'M3 1h10v2h-1v2l-2 2v2l2 2v2h1v2H3v-2h1v-2l2-2V7L4 5V3H3z',
          fill: '#ffffff',
          stroke: '#000',
          strokeWidth: 1,
        },
      },
      { tag: 'path', attrs: { d: 'M5 4h6v1l-2 2H7L5 5z M7 11h2l2 2H5z', fill: '#c8a050' } },
    ],
  },
  lock: {
    isCrisp: true,
    elements: [
      {
        tag: 'path',
        attrs: { d: 'M10.5 7.5v-3a2.5 2.5 0 0 0-5 0v1', fill: 'none', stroke: '#000' },
      },
      {
        tag: 'rect',
        attrs: { x: 3.5, y: 7.5, width: 9, height: 7, fill: '#ffd966', stroke: '#000' },
      },
      { tag: 'rect', attrs: { x: 7, y: 10, width: 2, height: 2, fill: '#000' } },
    ],
  },
  image: {
    isCrisp: true,
    elements: [
      {
        tag: 'rect',
        attrs: { x: 1.5, y: 2.5, width: 13, height: 11, fill: '#fff', stroke: '#000' },
      },
      { tag: 'path', attrs: { d: 'M3 12h3v-2h2V8h1v1h1v1h1v1h1v1h1v1H3z', fill: '#008000' } },
      { tag: 'rect', attrs: { x: 10, y: 4, width: 2, height: 2, fill: '#ffcc00' } },
    ],
  },
  send: {
    isCrisp: true,
    elements: [
      {
        tag: 'rect',
        attrs: { x: 1.5, y: 5.5, width: 10, height: 7, fill: '#fff', stroke: '#000' },
      },
      { tag: 'path', attrs: { d: 'M2 6.5l4.5 3 4.5-3', fill: 'none', stroke: '#000' } },
      { tag: 'path', attrs: { d: 'M10 2h3V0.5l3 2.5-3 2.5V4h-3z', fill: '#00a000' } },
    ],
  },
  cut: {
    isCrisp: true,
    elements: [
      { tag: 'circle', attrs: { cx: 4.5, cy: 12, r: 2, fill: 'none', stroke: '#000' } },
      { tag: 'circle', attrs: { cx: 11.5, cy: 12, r: 2, fill: 'none', stroke: '#000' } },
      { tag: 'path', attrs: { d: 'M5.5 10.5L11 2M10.5 10.5L5 2', stroke: '#000' } },
    ],
  },
  copy: {
    isCrisp: true,
    elements: [
      {
        tag: 'rect',
        attrs: { x: 1.5, y: 1.5, width: 8, height: 10, fill: '#fff', stroke: '#000' },
      },
      {
        tag: 'rect',
        attrs: { x: 6.5, y: 4.5, width: 8, height: 10, fill: '#fff', stroke: '#000' },
      },
      { tag: 'path', attrs: { d: 'M8 7.5h5M8 9.5h5M8 11.5h3', stroke: '#000080' } },
    ],
  },
  paste: {
    isCrisp: true,
    elements: [
      {
        tag: 'rect',
        attrs: { x: 2.5, y: 2.5, width: 10, height: 12, fill: '#c8a060', stroke: '#000' },
      },
      { tag: 'rect', attrs: { x: 5, y: 1, width: 5, height: 3, fill: '#c0c0c0', stroke: '#000' } },
      { tag: 'rect', attrs: { x: 5.5, y: 6.5, width: 8, height: 8, fill: '#fff', stroke: '#000' } },
    ],
  },
  undo: {
    isCrisp: true,
    elements: [
      {
        tag: 'path',
        attrs: {
          d: 'M4 6.5h6a3.5 3.5 0 0 1 0 7H6',
          fill: 'none',
          stroke: '#000080',
          strokeWidth: 2,
        },
      },
      { tag: 'path', attrs: { d: 'M1 6.5l4-4v8z', fill: '#000080' } },
    ],
  },
  attach: {
    isCrisp: false,
    elements: [
      {
        tag: 'path',
        attrs: {
          d: 'M10.5 4.5v6a2.5 2.5 0 0 1-5 0v-7a1.5 1.5 0 0 1 3 0v6.5',
          fill: 'none',
          stroke: '#404040',
          strokeWidth: 1.3,
        },
      },
    ],
  },
  addressbook: {
    isCrisp: true,
    elements: [
      {
        tag: 'rect',
        attrs: { x: 2.5, y: 1.5, width: 11, height: 13, fill: '#c04040', stroke: '#000' },
      },
      { tag: 'rect', attrs: { x: 5, y: 4, width: 6, height: 4, fill: '#fff' } },
      { tag: 'path', attrs: { d: 'M1 4.5h3M1 8.5h3M1 12.5h3', stroke: '#000' } },
    ],
  },
  check: {
    isCrisp: false,
    elements: [
      {
        tag: 'path',
        attrs: { d: 'M2 9l4 4 8-10', fill: 'none', stroke: '#00a000', strokeWidth: 2 },
      },
    ],
  },
  select: {
    isCrisp: true,
    elements: [
      {
        tag: 'rect',
        attrs: {
          x: 2.5,
          y: 3.5,
          width: 11,
          height: 9,
          fill: 'none',
          stroke: '#000',
          strokeDasharray: '1 1',
        },
      },
    ],
  },
  lasso: {
    isCrisp: true,
    elements: [
      {
        tag: 'path',
        attrs: {
          d: 'M3 5l3-2 6 1 2 4-3 4-5 1-3-3z',
          fill: 'none',
          stroke: '#000',
          strokeDasharray: '1 1',
        },
      },
    ],
  },
  eraser: {
    isCrisp: true,
    elements: [
      { tag: 'path', attrs: { d: 'M2.5 10.5l6-6 5 5-4 4h-5z', fill: '#ffb6c1', stroke: '#000' } },
      { tag: 'path', attrs: { d: 'M5 8l4 4', stroke: '#000' } },
    ],
  },
  fill: {
    isCrisp: true,
    elements: [
      { tag: 'path', attrs: { d: 'M4.5 6.5l5-4 4 5-5 5z', fill: '#c0c0c0', stroke: '#000' } },
      { tag: 'path', attrs: { d: 'M4 7c-2 2-3 4-2 6 1 0 2-1 2-3z', fill: '#000080' } },
    ],
  },
  picker: {
    isCrisp: true,
    elements: [
      { tag: 'path', attrs: { d: 'M3 13l7-7 2 2-7 7H3z', fill: '#fff', stroke: '#000' } },
      { tag: 'rect', attrs: { x: 10, y: 2, width: 4, height: 4, fill: '#000' } },
    ],
  },
  pencil: {
    isCrisp: true,
    elements: [
      { tag: 'path', attrs: { d: 'M3 13l1-3 8-8 2 2-8 8z', fill: '#ffd966', stroke: '#000' } },
      { tag: 'path', attrs: { d: 'M3 13l1-3 2 2z', fill: '#000' } },
    ],
  },
  brush: {
    isCrisp: true,
    elements: [
      { tag: 'path', attrs: { d: 'M9 7l5-5 1 1-5 5z', fill: '#a0522d', stroke: '#000' } },
      { tag: 'path', attrs: { d: 'M8 8c-2 0-4 1-4 3s-1 3-2 3c3 1 7 0 7-3z', fill: '#000080' } },
    ],
  },
  spray: {
    isCrisp: true,
    elements: [
      {
        tag: 'rect',
        attrs: { x: 5.5, y: 6.5, width: 5, height: 8, fill: '#c0c0c0', stroke: '#000' },
      },
      { tag: 'rect', attrs: { x: 6.5, y: 4.5, width: 3, height: 2, fill: '#000' } },
      { tag: 'path', attrs: { d: 'M11 2h1M13 3h1M12 5h1M14 1h1', stroke: '#000' } },
    ],
  },
  text: {
    isCrisp: true,
    elements: [
      {
        tag: 'path',
        attrs: {
          d: 'M3 14L7 2h2l4 12h-2l-1-3H6l-1 3z M6.5 9h3L8 4.5z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      },
    ],
  },
  line: {
    isCrisp: false,
    elements: [{ tag: 'path', attrs: { d: 'M2 14L14 2', stroke: '#000', strokeWidth: 1.5 } }],
  },
  curve: {
    isCrisp: false,
    elements: [
      {
        tag: 'path',
        attrs: { d: 'M2 13c3-10 9 0 12-10', fill: 'none', stroke: '#000', strokeWidth: 1.5 },
      },
    ],
  },
  rect: {
    isCrisp: true,
    elements: [
      {
        tag: 'rect',
        attrs: { x: 2.5, y: 3.5, width: 11, height: 9, fill: 'none', stroke: '#000' },
      },
    ],
  },
  poly: {
    isCrisp: true,
    elements: [
      { tag: 'path', attrs: { d: 'M2.5 12.5l2-9 6 2 3-2v9z', fill: 'none', stroke: '#000' } },
    ],
  },
  ellipse: {
    isCrisp: false,
    elements: [
      { tag: 'ellipse', attrs: { cx: 8, cy: 8, rx: 6, ry: 4.5, fill: 'none', stroke: '#000' } },
    ],
  },
  rrect: {
    isCrisp: false,
    elements: [
      {
        tag: 'rect',
        attrs: { x: 2.5, y: 3.5, width: 11, height: 9, rx: 3, fill: 'none', stroke: '#000' },
      },
    ],
  },
};
