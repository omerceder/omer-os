import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MenuBar } from './MenuBar';
import type { MenuBarMenu } from './types';

function setup(onAbout = vi.fn()) {
  const menus: MenuBarMenu[] = [
    { id: 'file', label: 'File', mnemonic: 'F' },
    {
      id: 'help',
      label: 'Help',
      mnemonic: 'H',
      entries: [
        { kind: 'command', id: 'topics', label: 'Help Topics', isDisabled: true },
        { kind: 'separator', id: 'sep' },
        { kind: 'command', id: 'about', label: 'About Omer OS', mnemonic: 'A', onSelect: onAbout },
      ],
    },
  ];
  render(<MenuBar menus={menus} layout="buttons" />);
  return { user: userEvent.setup(), onAbout };
}

describe('MenuBar', () => {
  it('underlines mnemonics and keeps decorative titles out of the accessibility tree', () => {
    const { container } = render(
      <MenuBar menus={[{ id: 'file', label: 'File', mnemonic: 'F' }]} />,
    );
    expect(container.querySelector('u')).toHaveTextContent('F');
    expect(container.firstElementChild).toHaveAttribute('aria-hidden', 'true');
  });

  it('opens a menu on click, focusing the first enabled command', async () => {
    const { user } = setup();
    const trigger = screen.getByRole('button', { name: 'Help' });
    await user.click(trigger);
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('menuitem', { name: 'About Omer OS' })).toHaveFocus();
  });

  it('runs the command and closes the menu', async () => {
    const { user, onAbout } = setup();
    await user.click(screen.getByRole('button', { name: 'Help' }));
    await user.click(screen.getByRole('menuitem', { name: 'About Omer OS' }));
    expect(onAbout).toHaveBeenCalledOnce();
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
  });

  it('opens with ArrowDown and closes with Escape, returning focus to the trigger', async () => {
    const { user } = setup();
    const trigger = screen.getByRole('button', { name: 'Help' });
    trigger.focus();
    await user.keyboard('{ArrowDown}');
    expect(screen.getByRole('menu', { name: 'Help' })).toBeInTheDocument();
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
  });

  it('closes when clicking outside', async () => {
    const { user } = setup();
    await user.click(screen.getByRole('button', { name: 'Help' }));
    await user.click(document.body);
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
  });
});
