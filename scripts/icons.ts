/**
 * Renders the icon set from public/favicon.svg: favicon.ico (16, 32, 48), apple-touch-icon.png
 * (180, on the desktop teal: iOS fills transparency with black) and the web manifest's 192 and
 * 512 icons. Usage: `npm run icons`. Re-run after changing favicon.svg.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { chromium } from '@playwright/test';

const svg = readFileSync('public/favicon.svg', 'utf8');
const TEAL = '#008080';

const browser = await chromium.launch();
const page = await browser.newPage();

async function renderPng(size: number, padding: number, background: string): Promise<Buffer> {
  await page.setViewportSize({ width: size, height: size });
  const inner = size - padding * 2;
  await page.setContent(
    `<body style="margin:0;background:${background}">` +
      `<div style="padding:${String(padding)}px;width:${String(inner)}px;height:${String(inner)}px">` +
      svg.replace('<svg ', `<svg width="${String(inner)}" height="${String(inner)}" `) +
      '</div></body>',
  );
  return page.screenshot({ omitBackground: background === 'transparent' });
}

/** An .ico that holds PNG images, which every current browser reads. */
function icoFrom(images: readonly { size: number; png: Buffer }[]): Buffer {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(images.length, 4);
  let offset = 6 + 16 * images.length;
  const entries = images.map(({ size, png }) => {
    const entry = Buffer.alloc(16);
    entry.writeUInt8(size >= 256 ? 0 : size, 0);
    entry.writeUInt8(size >= 256 ? 0 : size, 1);
    entry.writeUInt16LE(1, 4);
    entry.writeUInt16LE(32, 6);
    entry.writeUInt32LE(png.length, 8);
    entry.writeUInt32LE(offset, 12);
    offset += png.length;
    return entry;
  });
  return Buffer.concat([header, ...entries, ...images.map(({ png }) => png)]);
}

const icoSizes = [16, 32, 48];
const icoImages = [];
for (const size of icoSizes) {
  icoImages.push({ size, png: await renderPng(size, 0, 'transparent') });
}
writeFileSync('public/favicon.ico', icoFrom(icoImages));
writeFileSync('public/apple-touch-icon.png', await renderPng(180, 18, TEAL));
writeFileSync('public/icon-192.png', await renderPng(192, 0, 'transparent'));
writeFileSync('public/icon-512.png', await renderPng(512, 0, 'transparent'));
await browser.close();
process.stdout.write('Wrote favicon.ico, apple-touch-icon.png, icon-192.png, icon-512.png\n');
