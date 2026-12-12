import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderDesktop } from '@/test/renderDesktop';

const BROWSER_TITLE = "Omer's Homepage — StarSurfer Navigator";
const BOUNDS = { x: 100, y: 50, width: 500, height: 400 };

function taskButton(name: string) {
  return within(screen.getByRole('navigation', { name: 'Open windows' })).getByRole('button', {
    name,
  });
}

describe('Window', () => {
  it('opens from a desktop icon on double-click, focused and listed on the taskbar', async () => {
    const user = userEvent.setup();
    renderDesktop();
    await user.dblClick(screen.getByRole('button', { name: 'Omer Mail' }));

    const mail = screen.getByRole('dialog', { name: 'New Message — Omer Mail' });
    expect(mail).toHaveFocus();
    expect(taskButton('Omer Mail')).toHaveAttribute('aria-pressed', 'true');
  });

  it('a single click only selects a desktop icon', async () => {
    const user = userEvent.setup();
    renderDesktop();
    await user.click(screen.getByRole('button', { name: 'Omer Mail' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('pressing a background window focuses it', async () => {
    const user = userEvent.setup();
    renderDesktop([
      { id: 'browser', bounds: BOUNDS },
      { id: 'mail', bounds: BOUNDS },
    ]);
    expect(taskButton('StarSurfer')).toHaveAttribute('aria-pressed', 'false');

    await user.click(screen.getByRole('heading', { name: BROWSER_TITLE }));
    expect(taskButton('StarSurfer')).toHaveAttribute('aria-pressed', 'true');
    expect(taskButton('Omer Mail')).toHaveAttribute('aria-pressed', 'false');
  });

  it('minimise hides the window; its taskbar button brings it back', async () => {
    const user = userEvent.setup();
    renderDesktop([{ id: 'browser', bounds: BOUNDS }]);

    await user.click(screen.getByRole('button', { name: `Minimize ${BROWSER_TITLE}` }));
    expect(screen.queryByRole('dialog', { name: BROWSER_TITLE })).not.toBeInTheDocument();
    expect(taskButton('StarSurfer')).toHaveAttribute('aria-pressed', 'false');

    await user.click(taskButton('StarSurfer'));
    expect(screen.getByRole('dialog', { name: BROWSER_TITLE })).toBeVisible();
    expect(taskButton('StarSurfer')).toHaveAttribute('aria-pressed', 'true');
  });

  it('close removes the window and returns focus to what opened it', async () => {
    const user = userEvent.setup();
    renderDesktop();
    const icon = screen.getByRole('button', { name: 'Omer Mail' });
    icon.focus();
    await user.keyboard('{Enter}');
    expect(screen.getByRole('dialog', { name: 'New Message — Omer Mail' })).toHaveFocus();

    await user.click(screen.getByRole('button', { name: 'Close New Message — Omer Mail' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(icon).toHaveFocus();
  });

  it('maximise is offered only to apps that can maximise; dialogs close on Escape', async () => {
    const user = userEvent.setup();
    renderDesktop([{ id: 'about', bounds: BOUNDS }]);
    const about = screen.getByRole('dialog', { name: 'About Omer OS' });
    expect(
      within(about).queryByRole('button', { name: /Minimize|Maximize/ }),
    ).not.toBeInTheDocument();

    await user.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('shows a loading message while the app loads, then its content', async () => {
    renderDesktop([{ id: 'paint', bounds: BOUNDS }]);
    expect(screen.getByText('Loading…')).toBeInTheDocument();
    expect(await screen.findByRole('img', { name: /Drawing canvas/ })).toBeInTheDocument();
  });
});
