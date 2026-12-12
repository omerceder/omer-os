import {
  formatCounter,
  minesLeft,
  MINE_COUNT,
  neighbours,
  newGame,
  revealCell,
  toggleFlag,
} from './logic';

// A deterministic "random" so the mine layout is the same every run.
function seeded(seed = 1): () => number {
  let value = seed;
  return () => {
    value = (value * 16807) % 2147483647;
    return value / 2147483647;
  };
}

describe('minesweeper engine', () => {
  it('never puts a mine under or around the first click', () => {
    for (let seed = 1; seed < 50; seed++) {
      const game = revealCell(newGame(), 40, seeded(seed));
      expect(game.status).not.toBe('lost');
      for (const index of [40, ...neighbours(40)]) expect(game.cells[index]?.hasMine).toBe(false);
      expect(game.cells.filter((cell) => cell.hasMine)).toHaveLength(MINE_COUNT);
    }
  });

  it('flood-fills the empty area around the first click', () => {
    const game = revealCell(newGame(), 40, seeded(3));
    expect(game.cells.filter((cell) => cell.isOpen).length).toBeGreaterThan(1);
  });

  it('loses on a mine and wins once every safe square is open', () => {
    const started = revealCell(newGame(), 0, seeded(7));
    const mine = started.cells.findIndex((cell) => cell.hasMine);
    const lost = revealCell(started, mine);
    expect(lost.status).toBe('lost');
    expect(lost.explodedIndex).toBe(mine);

    let game = started;
    started.cells.forEach((cell, index) => {
      if (!cell.hasMine) game = revealCell(game, index);
    });
    expect(game.status).toBe('won');
    expect(minesLeft(game)).toBe(0);
  });

  it('flags hidden squares only, and flagged squares cannot be opened', () => {
    const flagged = toggleFlag(newGame(), 5);
    expect(minesLeft(flagged)).toBe(MINE_COUNT - 1);
    expect(revealCell(flagged, 5)).toBe(flagged);
  });

  it('formats the LED counters', () => {
    expect(formatCounter(7)).toBe('007');
    expect(formatCounter(-3)).toBe('-03');
    expect(formatCounter(1500)).toBe('999');
  });
});
