/** Minesweeper rules, framework-free so they can be unit-tested. */

export const SIZE = 9;
export const MINE_COUNT = 10;

export interface Cell {
  hasMine: boolean;
  /** Mines in the eight neighbours. */
  adjacent: number;
  isOpen: boolean;
  isFlagged: boolean;
}

export type GameStatus = 'ready' | 'playing' | 'won' | 'lost';

export interface Game {
  cells: readonly Cell[];
  status: GameStatus;
  /** The mine that ended the game, shown red. */
  explodedIndex: number | null;
}

export function newGame(): Game {
  const cells = Array.from({ length: SIZE * SIZE }, () => ({
    hasMine: false,
    adjacent: 0,
    isOpen: false,
    isFlagged: false,
  }));
  return { cells, status: 'ready', explodedIndex: null };
}

export function neighbours(index: number): number[] {
  const row = Math.floor(index / SIZE);
  const col = index % SIZE;
  const result: number[] = [];
  for (let dr = -1; dr <= 1; dr++) {
    for (let dc = -1; dc <= 1; dc++) {
      const r = row + dr;
      const c = col + dc;
      if ((dr || dc) && r >= 0 && r < SIZE && c >= 0 && c < SIZE) result.push(r * SIZE + c);
    }
  }
  return result;
}

/**
 * Plants mines away from the first click and its neighbours, so the first click always opens
 * an area. Draws from the free squares, so it needs exactly `MINE_COUNT` random numbers.
 */
export function plantMines(cells: Cell[], safeIndex: number, random: () => number): void {
  const banned = new Set([safeIndex, ...neighbours(safeIndex)]);
  const free = cells.map((_, index) => index).filter((index) => !banned.has(index));
  for (let placed = 0; placed < MINE_COUNT; placed++) {
    const [index] = free.splice(Math.floor(random() * free.length), 1);
    const cell = index === undefined ? undefined : cells[index];
    if (cell) cell.hasMine = true;
  }
  cells.forEach((cell, index) => {
    cell.adjacent = neighbours(index).filter((n) => cells[n]?.hasMine).length;
  });
}

/** A `random` that replays these numbers, so a reducer stays pure (React may call it twice). */
export function replay(values: readonly number[]): () => number {
  let next = 0;
  return () => values[next++ % values.length] ?? 0;
}

function isOver(game: Game): boolean {
  return game.status === 'won' || game.status === 'lost';
}

/** Opens a square: plants mines on the first click, flood-fills empty areas, detects win/loss. */
export function revealCell(game: Game, index: number, random: () => number = Math.random): Game {
  const target = game.cells[index];
  if (isOver(game) || !target || target.isOpen || target.isFlagged) return game;
  const cells = game.cells.map((cell) => ({ ...cell }));
  if (game.status === 'ready') plantMines(cells, index, random);

  if (cells[index]?.hasMine) {
    for (const cell of cells) if (cell.hasMine) cell.isOpen = true;
    return { cells, status: 'lost', explodedIndex: index };
  }

  const stack = [index];
  while (stack.length > 0) {
    const current = stack.pop();
    const cell = current === undefined ? undefined : cells[current];
    if (current === undefined || !cell || cell.isOpen || cell.isFlagged) continue;
    cell.isOpen = true;
    if (cell.adjacent === 0) stack.push(...neighbours(current));
  }

  if (cells.every((cell) => cell.hasMine || cell.isOpen)) {
    for (const cell of cells) if (cell.hasMine) cell.isFlagged = true;
    return { cells, status: 'won', explodedIndex: null };
  }
  return { cells, status: 'playing', explodedIndex: null };
}

export function toggleFlag(game: Game, index: number): Game {
  const target = game.cells[index];
  if (isOver(game) || !target || target.isOpen) return game;
  const cells = game.cells.map((cell, i) =>
    i === index ? { ...cell, isFlagged: !cell.isFlagged } : cell,
  );
  return { ...game, cells };
}

export function minesLeft(game: Game): number {
  return MINE_COUNT - game.cells.filter((cell) => cell.isFlagged).length;
}

/** The LED counters: three digits, or "-" and two digits when negative. */
export function formatCounter(value: number): string {
  return value < 0
    ? `-${String(Math.abs(value)).padStart(2, '0')}`
    : String(Math.min(value, 999)).padStart(3, '0');
}
