import { memo, type ReactElement } from 'react';
import { cn } from '@/lib/cn';
import type { Cell } from './logic';
import type { CellHandlers } from './useMinesweeper';
import { SIZE } from './logic';

const NUMBER_COLOUR = [
  '',
  'text-mine-1',
  'text-mine-2',
  'text-mine-3',
  'text-mine-4',
  'text-mine-5',
  'text-mine-6',
  'text-mine-7',
  'text-mine-8',
] as const;

function FlagGlyph(): ReactElement {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" shapeRendering="crispEdges" aria-hidden="true">
      <path d="M8 3h1v8H8z" fill="#000000" />
      <path d="M8 3L3 5.5 8 8z" fill="#ff0000" />
      <path d="M5 11h6v1H5z M4 12h8v1H4z" fill="#000000" />
    </svg>
  );
}

function MineGlyph(): ReactElement {
  return (
    <svg width="18" height="18" viewBox="0 0 16 16" shapeRendering="crispEdges" aria-hidden="true">
      <path d="M8 1.5v13M1.5 8h13M3.5 3.5l9 9M12.5 3.5l-9 9" stroke="#000000" />
      <circle cx="8" cy="8" r="4" fill="#000000" />
      <rect x="6" y="6" width="2" height="2" fill="#ffffff" />
    </svg>
  );
}

function cellLabel(cell: Cell, index: number): string {
  if (cell.isOpen) {
    if (cell.hasMine) return 'Mine';
    return cell.adjacent > 0 ? `${String(cell.adjacent)} nearby` : 'Empty';
  }
  const square = `${String(Math.floor(index / SIZE) + 1)}-${String((index % SIZE) + 1)}`;
  return cell.isFlagged ? `Flagged square ${square}` : `Hidden square ${square}`;
}

export interface MineCellProps {
  cell: Cell;
  index: number;
  isExploded: boolean;
  handlers: CellHandlers;
}

/**
 * One square. Memoised: a click changes a few squares, and the
 * engine keeps unchanged ones as the same objects, so only those re-render.
 */
export const MineCell = memo(function MineCell({
  cell,
  index,
  isExploded,
  handlers,
}: MineCellProps): ReactElement {
  const number = cell.isOpen && !cell.hasMine && cell.adjacent > 0 ? cell.adjacent : null;
  return (
    <button
      type="button"
      aria-label={cellLabel(cell, index)}
      onClick={() => {
        handlers.reveal(index);
      }}
      onContextMenu={(event) => {
        event.preventDefault();
        handlers.contextMenu(index);
      }}
      onKeyDown={(event) => {
        // F flags from the keyboard (Enter and Space already open, as on any button).
        if (event.key !== 'f' && event.key !== 'F') return;
        event.preventDefault();
        if (!cell.isOpen) handlers.flag(index);
      }}
      onPointerDown={(event) => {
        if (!cell.isOpen) handlers.pressStart(index, event.pointerType, event.button);
      }}
      onPointerUp={handlers.pressEnd}
      onPointerLeave={handlers.pressEnd}
      onPointerCancel={handlers.pressCancel}
      className={cn(
        'flex size-24 cursor-default touch-manipulation items-center justify-center border-0 p-0 font-pixel text-16 leading-none font-bold focus-dotted',
        isExploded ? 'bg-mine-boom' : 'bg-face',
        cell.isOpen ? 'bevel-mine-open' : 'bevel-mine-raised',
        number === null ? 'text-black' : NUMBER_COLOUR[number],
      )}
    >
      {number}
      {cell.isFlagged && !cell.isOpen && <FlagGlyph />}
      {cell.isOpen && cell.hasMine && <MineGlyph />}
    </button>
  );
});
