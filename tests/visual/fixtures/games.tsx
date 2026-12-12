/**
 * Test-only page for the visual tests: Minesweeper (240×304) or, with `?paint`, Pixel Paint,
 * each on its own at its window size.
 */
import { StrictMode, type ReactElement } from 'react';
import { createRoot } from 'react-dom/client';
import '@/theme/fonts';
import './fixtures.css';
import { MinesweeperApp } from '@/apps/minesweeper/MinesweeperApp';
import { PaintApp } from '@/apps/paint/PaintApp';

function Fixture(): ReactElement {
  const isPaint = new URLSearchParams(window.location.search).has('paint');
  return (
    <div className={isPaint ? 'flex h-520 w-720' : 'flex h-304 w-240'}>
      {isPaint ? <PaintApp /> : <MinesweeperApp />}
    </div>
  );
}

const root = document.getElementById('root');
if (!root) throw new Error('Missing #root');
createRoot(root).render(
  <StrictMode>
    <Fixture />
  </StrictMode>,
);
