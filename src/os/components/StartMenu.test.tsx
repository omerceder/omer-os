import { act, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { setViewportWidth } from '@/test/fakeMatchMedia';
import { renderDesktop } from '@/test/renderDesktop';

function startButton() {
  return screen.getByRole('button', { name: 'Start' });
}

describe('Start menu', () => {
  it('opens from the Start button with nothing highlighted, and arrows move through it', async () => {
    const user = userEvent.setup();
    renderDesktop();
    await user.click(startButton());
    expect(startButton()).toHaveAttribute('aria-expanded', 'true');
    const menu = screen.getByRole('menu', { name: 'Start menu' });
    expect(menu).toHaveFocus();

    await user.keyboard('{ArrowDown}');
    expect(within(menu).getByRole('menuitem', { name: 'StarSurfer Navigator' })).toHaveFocus();
    await user.keyboard('{ArrowUp}');
    expect(within(menu).getByRole('menuitem', { name: 'Shut Down…' })).toHaveFocus();
  });

  it('ArrowRight opens a submenu, ArrowLeft returns to its trigger', async () => {
    const user = userEvent.setup();
    renderDesktop();
    await user.click(startButton());
    await user.keyboard('{ArrowDown}{ArrowDown}{ArrowDown}');
    const programs = screen.getByRole('menuitem', { name: 'Programs' });
    expect(programs).toHaveFocus();

    await user.keyboard('{ArrowRight}');
    expect(programs).toHaveAttribute('aria-expanded', 'true');
    const submenu = screen.getByRole('menu', { name: 'Programs' });
    expect(within(submenu).getByRole('menuitem', { name: 'StarSurfer Navigator' })).toHaveFocus();

    await user.keyboard('{ArrowUp}');
    expect(within(submenu).getByRole('menuitem', { name: 'Minesweeper' })).toHaveFocus();

    await user.keyboard('{ArrowLeft}');
    expect(screen.queryByRole('menu', { name: 'Programs' })).not.toBeInTheDocument();
    expect(programs).toHaveFocus();
  });

  it('choosing an item opens the app and closes the menu', async () => {
    const user = userEvent.setup();
    renderDesktop();
    await user.click(startButton());
    await user.hover(screen.getByRole('menuitem', { name: 'Programs' }));
    await user.click(screen.getByRole('menuitem', { name: 'Minesweeper' }));

    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
    expect(screen.getByRole('dialog', { name: 'Minesweeper' })).toBeInTheDocument();
  });

  it('Escape closes the menu and puts focus back on the Start button', async () => {
    const user = userEvent.setup();
    renderDesktop();
    await user.click(startButton());
    await user.keyboard('{ArrowDown}{Escape}');
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
    expect(startButton()).toHaveFocus();
    expect(startButton()).toHaveAttribute('aria-expanded', 'false');
  });

  it('a press on the desktop closes it', async () => {
    const user = userEvent.setup();
    renderDesktop();
    await user.click(startButton());
    await user.click(screen.getByRole('button', { name: 'Recycle Bin' }));
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
  });
});

describe('phone layout', () => {
  it('opens windows on a single tap, one at a time, and submenus get a Back row', async () => {
    const user = userEvent.setup();
    act(() => {
      setViewportWidth(390);
    });
    renderDesktop();

    await user.click(screen.getByRole('button', { name: 'Omer Mail' }));
    await user.click(screen.getByRole('button', { name: 'Resume.pdf' }));
    expect(screen.getByRole('dialog', { name: 'Resume.pdf — Document Viewer' })).toBeVisible();
    expect(
      screen.queryByRole('dialog', { name: 'New Message — Omer Mail' }),
    ).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /^Maximize/ })).not.toBeInTheDocument();

    await user.click(startButton());
    await user.click(screen.getByRole('menuitem', { name: 'Documents' }));
    const submenu = screen.getByRole('menu', { name: 'Documents' });
    await user.click(within(submenu).getByRole('menuitem', { name: 'Back' }));
    expect(screen.queryByRole('menu', { name: 'Documents' })).not.toBeInTheDocument();
  });
});
