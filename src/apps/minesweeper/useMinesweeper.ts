import { useCallback, useEffect, useMemo, useReducer, useRef, useState } from 'react';
import { MINE_COUNT, newGame, replay, revealCell, toggleFlag, type Game } from './logic';

type GameAction =
  | { type: 'reveal'; index: number; randomValues: readonly number[] }
  | { type: 'flag'; index: number }
  | { type: 'reset' };

function gameReducer(game: Game, action: GameAction): Game {
  switch (action.type) {
    case 'reveal':
      return revealCell(game, action.index, replay(action.randomValues));
    case 'flag':
      return toggleFlag(game, action.index);
    case 'reset':
      return newGame();
  }
}

const LONG_PRESS_MS = 420;
const MAX_SECONDS = 999;

export interface CellHandlers {
  reveal: (index: number) => void;
  flag: (index: number) => void;
  /** Right-click: flags with a mouse. On touch the long press already flagged, so it is ignored. */
  contextMenu: (index: number) => void;
  /** Pointer down on a hidden square: the "wow" face for a mouse, a long-press timer for touch. */
  pressStart: (index: number, pointerType: string, button: number) => void;
  pressEnd: () => void;
  /** The browser took the touch over (a scroll): no click follows, so forget the long press. */
  pressCancel: () => void;
}

export interface Minesweeper {
  game: Game;
  seconds: number;
  /** A square is being pressed: the smiley says "oh!". */
  isPressing: boolean;
  handlers: CellHandlers;
  reset: () => void;
}

/** Minesweeper's state: the pure engine plus the timer and the pointer details. */
export function useMinesweeper(): Minesweeper {
  const [game, dispatch] = useReducer(gameReducer, undefined, newGame);
  const [seconds, setSeconds] = useState(0);
  const [isPressing, setIsPressing] = useState(false);
  const pressTimer = useRef<number | undefined>(undefined);
  // A long press flags the square; the click that follows it must not open it too.
  const isLongPress = useRef(false);
  // Android also fires contextmenu on a long press; without this the square would flag twice.
  const lastPointerType = useRef('mouse');

  useEffect(() => {
    if (game.status !== 'playing') return;
    const timer = window.setInterval(() => {
      setSeconds((current) => Math.min(MAX_SECONDS, current + 1));
    }, 1000);
    return () => {
      window.clearInterval(timer);
    };
  }, [game.status]);

  useEffect(
    () => () => {
      window.clearTimeout(pressTimer.current);
    },
    [],
  );

  const handlers = useMemo<CellHandlers>(
    () => ({
      reveal: (index) => {
        if (isLongPress.current) {
          isLongPress.current = false;
          return;
        }
        const randomValues = Array.from({ length: MINE_COUNT }, () => Math.random());
        dispatch({ type: 'reveal', index, randomValues });
      },
      flag: (index) => {
        dispatch({ type: 'flag', index });
      },
      contextMenu: (index) => {
        if (lastPointerType.current !== 'touch') dispatch({ type: 'flag', index });
      },
      pressStart: (index, pointerType, button) => {
        lastPointerType.current = pointerType;
        isLongPress.current = false;
        if (pointerType === 'touch') {
          window.clearTimeout(pressTimer.current);
          pressTimer.current = window.setTimeout(() => {
            isLongPress.current = true;
            dispatch({ type: 'flag', index });
          }, LONG_PRESS_MS);
        } else if (button === 0) {
          setIsPressing(true);
        }
      },
      pressEnd: () => {
        window.clearTimeout(pressTimer.current);
        setIsPressing(false);
      },
      pressCancel: () => {
        window.clearTimeout(pressTimer.current);
        isLongPress.current = false;
        setIsPressing(false);
      },
    }),
    [],
  );

  const reset = useCallback(() => {
    dispatch({ type: 'reset' });
    setSeconds(0);
  }, []);

  return { game, seconds, isPressing, handlers, reset };
}
