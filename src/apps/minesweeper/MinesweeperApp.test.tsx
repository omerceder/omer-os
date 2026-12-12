import { act, fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MinesweeperApp } from './MinesweeperApp';

describe('MinesweeperApp', () => {
  it('opens squares, flags with right-click, and starts over', async () => {
    const user = userEvent.setup();
    render(<MinesweeperApp />);
    expect(screen.getByRole('img', { name: 'Mines left: 10' })).toBeInTheDocument();

    fireEvent.contextMenu(screen.getByRole('button', { name: 'Hidden square 1-1' }));
    expect(screen.getByRole('button', { name: 'Flagged square 1-1' })).toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'Mines left: 9' })).toBeInTheDocument();

    // The first click is always safe and opens at least that square.
    await user.click(screen.getByRole('button', { name: 'Hidden square 5-5' }));
    expect(screen.queryByRole('button', { name: 'Hidden square 5-5' })).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'New game' }));
    expect(screen.getAllByRole('button', { name: /^Hidden square/ })).toHaveLength(81);
    expect(screen.getByRole('img', { name: 'Seconds: 0' })).toBeInTheDocument();
  });

  it('flags with the F key', async () => {
    const user = userEvent.setup();
    render(<MinesweeperApp />);
    screen.getByRole('button', { name: 'Hidden square 2-3' }).focus();
    await user.keyboard('f');
    expect(screen.getByRole('button', { name: 'Flagged square 2-3' })).toBeInTheDocument();
  });

  it('flags once on an Android long press, which also fires contextmenu', () => {
    vi.useFakeTimers();
    render(<MinesweeperApp />);
    const square = screen.getByRole('button', { name: 'Hidden square 1-1' });
    fireEvent.pointerDown(square, { pointerType: 'touch', button: 0 });
    act(() => {
      vi.advanceTimersByTime(500);
    });
    fireEvent.contextMenu(square);
    fireEvent.pointerUp(square, { pointerType: 'touch' });
    fireEvent.click(square);
    expect(screen.getByRole('button', { name: 'Flagged square 1-1' })).toBeInTheDocument();
    vi.useRealTimers();
  });
});
