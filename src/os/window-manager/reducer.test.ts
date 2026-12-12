import type { AppId, Bounds, WindowManagerAction, WindowManagerState } from '../types';
import {
  EMPTY_WINDOW_MANAGER_STATE,
  topVisibleWindowId,
  windowManagerReducer,
  Z_INDEX_CEILING,
} from './reducer';

const BOUNDS: Bounds = { x: 100, y: 50, width: 400, height: 300 };

function run(actions: readonly WindowManagerAction[], start = EMPTY_WINDOW_MANAGER_STATE) {
  return actions.reduce<WindowManagerState>(windowManagerReducer, start);
}

const open = (id: AppId, isExclusive = false): WindowManagerAction => ({
  type: 'open',
  id,
  bounds: BOUNDS,
  isExclusive,
});

function windowOf(state: WindowManagerState, id: AppId) {
  const found = state.windows.find((appWindow) => appWindow.id === id);
  if (!found) throw new Error(`${id} is not open`);
  return found;
}

describe('windowManagerReducer', () => {
  it('opens a window on top and focuses it', () => {
    const state = run([open('browser'), open('mail')]);
    expect(state.windows.map((appWindow) => appWindow.id)).toEqual(['browser', 'mail']);
    expect(state.focusedId).toBe('mail');
    expect(windowOf(state, 'mail').zIndex).toBeGreaterThan(windowOf(state, 'browser').zIndex);
    expect(windowOf(state, 'mail')).toMatchObject({ ...BOUNDS, isMinimized: false });
  });

  it('re-opening an open window restores and raises it instead of adding another', () => {
    const state = run([
      open('browser'),
      open('mail'),
      { type: 'minimize', id: 'browser' },
      open('browser'),
    ]);
    expect(state.windows).toHaveLength(2);
    expect(state.focusedId).toBe('browser');
    expect(windowOf(state, 'browser').isMinimized).toBe(false);
    expect(windowOf(state, 'browser').zIndex).toBe(state.topZIndex);
  });

  it('exclusive open (phones) minimises every other window', () => {
    const state = run([open('browser', true), open('mail', true)]);
    expect(windowOf(state, 'browser').isMinimized).toBe(true);
    expect(windowOf(state, 'mail').isMinimized).toBe(false);
  });

  it('close removes the window and focuses the next top-most visible one', () => {
    const state = run([
      open('browser'),
      open('paint'),
      { type: 'minimize', id: 'paint' },
      open('mail'),
      { type: 'close', id: 'mail' },
    ]);
    expect(state.windows.map((appWindow) => appWindow.id)).toEqual(['browser', 'paint']);
    expect(state.focusedId).toBe('browser');
  });

  it('closing an unfocused window keeps focus where it is', () => {
    const state = run([open('browser'), open('mail'), { type: 'close', id: 'browser' }]);
    expect(state.focusedId).toBe('mail');
  });

  it('focus raises the window; focusing the top window again changes nothing', () => {
    const opened = run([open('browser'), open('mail')]);
    const focused = windowManagerReducer(opened, {
      type: 'focus',
      id: 'browser',
      isExclusive: false,
    });
    expect(focused.focusedId).toBe('browser');
    expect(windowOf(focused, 'browser').zIndex).toBe(focused.topZIndex);
    expect(
      windowManagerReducer(focused, { type: 'focus', id: 'browser', isExclusive: false }),
    ).toBe(focused);
  });

  it('minimise hides the window and passes focus on', () => {
    const state = run([open('browser'), open('mail'), { type: 'minimize', id: 'mail' }]);
    expect(windowOf(state, 'mail').isMinimized).toBe(true);
    expect(state.focusedId).toBe('browser');
  });

  it('toggleMaximize keeps the bounds so un-maximising restores them', () => {
    const maximised = run([open('browser'), { type: 'toggleMaximize', id: 'browser' }]);
    expect(windowOf(maximised, 'browser')).toMatchObject({ ...BOUNDS, isMaximized: true });
    const restored = windowManagerReducer(maximised, { type: 'toggleMaximize', id: 'browser' });
    expect(windowOf(restored, 'browser')).toMatchObject({ ...BOUNDS, isMaximized: false });
  });

  it('move and resize change only the target window object', () => {
    const opened = run([open('browser'), open('mail')]);
    const moved = run(
      [
        { type: 'move', id: 'mail', position: { x: 5, y: 6 } },
        { type: 'resize', id: 'mail', size: { width: 500, height: 450 } },
      ],
      opened,
    );
    expect(windowOf(moved, 'mail')).toMatchObject({ x: 5, y: 6, width: 500, height: 450 });
    expect(windowOf(moved, 'browser')).toBe(windowOf(opened, 'browser'));
  });

  describe('taskbarClick', () => {
    const click = (id: AppId): WindowManagerAction => ({
      type: 'taskbarClick',
      id,
      isExclusive: false,
    });

    it('restores and focuses a minimised window', () => {
      const state = run([open('browser'), { type: 'minimize', id: 'browser' }, click('browser')]);
      expect(windowOf(state, 'browser').isMinimized).toBe(false);
      expect(state.focusedId).toBe('browser');
    });

    it('minimises the focused window', () => {
      const state = run([open('browser'), click('browser')]);
      expect(windowOf(state, 'browser').isMinimized).toBe(true);
      expect(state.focusedId).toBeNull();
    });

    it('focuses a visible window that is not focused', () => {
      const state = run([open('browser'), open('mail'), click('browser')]);
      expect(state.focusedId).toBe('browser');
      expect(windowOf(state, 'browser').isMinimized).toBe(false);
    });

    it('ignores windows that are not open', () => {
      const opened = run([open('browser')]);
      expect(windowManagerReducer(opened, click('mail'))).toBe(opened);
    });
  });

  it('showDesktop minimises everything and clears focus', () => {
    const state = run([open('browser'), open('mail'), { type: 'showDesktop' }]);
    expect(state.windows.every((appWindow) => appWindow.isMinimized)).toBe(true);
    expect(state.focusedId).toBeNull();
  });

  it('fitToViewport pulls windows back on screen and leaves fitting ones untouched', () => {
    const opened = run([
      open('browser'),
      { type: 'move', id: 'browser', position: { x: 1300, y: 860 } },
      open('mail'),
    ]);
    const fitted = windowManagerReducer(opened, {
      type: 'fitToViewport',
      viewport: { width: 800, height: 600 },
    });
    expect(windowOf(fitted, 'browser')).toMatchObject({ x: 720, y: 530 });
    expect(windowOf(fitted, 'mail')).toBe(windowOf(opened, 'mail'));
  });
});

describe('topVisibleWindowId', () => {
  it('skips minimised windows and returns null when nothing is visible', () => {
    const state = run([open('browser'), open('mail'), { type: 'minimize', id: 'mail' }]);
    expect(topVisibleWindowId(state.windows)).toBe('browser');
    expect(topVisibleWindowId([])).toBeNull();
  });

  it('renumbers the stack before window z-indexes reach the taskbar', () => {
    let state = windowManagerReducer(EMPTY_WINDOW_MANAGER_STATE, {
      type: 'open',
      id: 'browser',
      bounds: { x: 0, y: 0, width: 400, height: 300 },
      isExclusive: false,
    });
    state = windowManagerReducer(state, {
      type: 'open',
      id: 'mail',
      bounds: { x: 0, y: 0, width: 400, height: 300 },
      isExclusive: false,
    });
    for (let raise = 0; raise < 2 * Z_INDEX_CEILING; raise += 1) {
      const id = raise % 2 === 0 ? 'browser' : 'mail';
      state = windowManagerReducer(state, { type: 'focus', id, isExclusive: false });
    }
    const zIndexes = state.windows.map((appWindow) => appWindow.zIndex);
    expect(Math.max(...zIndexes)).toBeLessThanOrEqual(Z_INDEX_CEILING);
    expect(topVisibleWindowId(state.windows)).toBe('mail');
  });

  it('shrinks windows that no longer fit when the screen gets smaller', () => {
    const state = windowManagerReducer(EMPTY_WINDOW_MANAGER_STATE, {
      type: 'open',
      id: 'browser',
      bounds: { x: 190, y: 18, width: 1120, height: 790 },
      isExclusive: false,
    });
    const fitted = windowManagerReducer(state, {
      type: 'fitToViewport',
      viewport: { width: 1024, height: 700 },
    });
    expect(fitted.windows[0]).toMatchObject({ width: 1024, height: 660 });
  });
});
