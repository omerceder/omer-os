import type { ReactElement } from 'react';
import { MenuBar, type MenuBarMenu } from '@/ui';
import { Face, type FaceKind } from './Face';
import { LedCounter } from './LedCounter';
import { minesLeft } from './logic';
import { MineCell } from './MineCell';
import { useMinesweeper } from './useMinesweeper';

const MENUS: readonly MenuBarMenu[] = [
  { id: 'game', label: 'Game', mnemonic: 'G' },
  { id: 'help', label: 'Help', mnemonic: 'H' },
];

/** Minesweeper: 9×9, 10 mines, centred in its window. */
export function MinesweeperApp(): ReactElement {
  const { game, seconds, isPressing, handlers, reset } = useMinesweeper();
  const isOver = game.status === 'won' || game.status === 'lost';
  const face: FaceKind =
    game.status === 'lost' ? 'dead' : game.status === 'won' ? 'cool' : isPressing ? 'wow' : 'smile';

  return (
    <div className="flex min-h-0 grow items-center justify-center bg-face">
      <div className="box-border flex h-304 w-240 flex-col bg-face text-black select-none">
        <MenuBar menus={MENUS} className="box-border h-20 gap-12 py-2" />
        <div className="mx-3 mb-3 flex grow flex-col items-center gap-6 p-6 bevel-mine-raised">
          <div className="box-border flex h-40 w-222 items-center justify-between px-6 bevel-mine-sunken">
            <LedCounter value={minesLeft(game)} label="Mines left" />
            <button
              type="button"
              aria-label="New game"
              onClick={reset}
              className="flex size-30 cursor-pointer items-center justify-center border-0 bg-face p-0 bevel-mine-face focus-dotted active:bevel-mine-open"
            >
              <Face kind={face} />
            </button>
            <LedCounter value={seconds} label="Seconds" />
          </div>
          <div
            role="group"
            aria-label="Minefield, 9 by 9, 10 mines. Click to reveal, right-click or long-press to flag."
            aria-disabled={isOver}
            className="box-border grid size-222 grid-cols-9 p-3 bevel-mine-field"
          >
            {game.cells.map((cell, index) => (
              <MineCell
                // The board is a fixed 81 squares that never reorder: the index is the identity.
                key={index}
                cell={cell}
                index={index}
                isExploded={game.explodedIndex === index}
                handlers={handlers}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
