import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderDesktop } from '@/test/renderDesktop';

const BOUNDS = { x: 100, y: 50, width: 600, height: 420 };

beforeEach(() => {
  window.sessionStorage.clear();
});

describe('My Computer', () => {
  it('describes the selected drive and opens Portfolio (D:) in the browser', async () => {
    const user = userEvent.setup();
    renderDesktop([{ id: 'myComputer', bounds: BOUNDS }]);
    const drive = await screen.findByRole('button', { name: 'Portfolio (D:)' });
    await user.click(drive);
    expect(drive).toHaveAttribute('aria-pressed', 'true');
    expect(
      screen.getByText("Compact disc. Open it to launch Omer's homepage."),
    ).toBeInTheDocument();
    await user.dblClick(drive);
    expect(
      screen.getByRole('dialog', { name: "Omer's Homepage — StarSurfer Navigator" }),
    ).toBeInTheDocument();
  });

  it('opens About Omer OS from the Help menu, and OK closes it', async () => {
    const user = userEvent.setup();
    renderDesktop([{ id: 'myComputer', bounds: BOUNDS }]);
    await user.click(await screen.findByRole('button', { name: 'Help' }));
    await user.click(screen.getByRole('menuitem', { name: 'About Omer OS' }));
    const about = screen.getByRole('dialog', { name: 'About Omer OS' });
    await user.click(await within(about).findByRole('button', { name: 'OK' }));
    expect(screen.queryByRole('dialog', { name: 'About Omer OS' })).not.toBeInTheDocument();
  });
});

describe('Recycle Bin', () => {
  it('empties for the rest of the session', async () => {
    const user = userEvent.setup();
    renderDesktop([{ id: 'recycleBin', bounds: BOUNDS }]);
    expect(await screen.findByText('flash_intro.swf')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Empty Recycle Bin' }));
    expect(screen.getByText('This folder is empty. Goodbye, flash_intro.swf.')).toBeInTheDocument();
    expect(screen.getByText('0 object(s)')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Empty Recycle Bin' })).toBeDisabled();
  });
});

describe('Run', () => {
  it('opens a program by name and closes itself', async () => {
    const user = userEvent.setup();
    renderDesktop([{ id: 'run', bounds: BOUNDS }]);
    const input = await screen.findByLabelText('Open:');
    expect(input).toHaveFocus();
    await user.clear(input);
    await user.type(input, 'mail{Enter}');
    expect(screen.queryByRole('dialog', { name: 'Run' })).not.toBeInTheDocument();
    expect(screen.getByRole('dialog', { name: 'New Message — Omer Mail' })).toBeInTheDocument();
  });
});
