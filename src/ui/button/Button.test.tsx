import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Button } from './Button';
import { LinkButton } from './LinkButton';

describe('Button', () => {
  it('is a non-submitting button by default and reports clicks', async () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>OK</Button>);
    const button = screen.getByRole('button', { name: 'OK' });
    expect(button).toHaveAttribute('type', 'button');
    await userEvent.click(button);
    expect(onClick).toHaveBeenCalledOnce();
  });

  it('shows the pressed bevel and exposes aria-pressed', () => {
    render(<Button isPressed>Start</Button>);
    const button = screen.getByRole('button', { name: 'Start' });
    expect(button).toHaveAttribute('aria-pressed', 'true');
    expect(button).toHaveClass('bevel-pressed');
    expect(button).not.toHaveClass('bevel-raised');
  });

  it('does not react when disabled', async () => {
    const onClick = vi.fn();
    render(
      <Button disabled onClick={onClick}>
        Browse…
      </Button>,
    );
    await userEvent.click(screen.getByRole('button', { name: 'Browse…' }));
    expect(onClick).not.toHaveBeenCalled();
  });

  it('lets callers override sizes', () => {
    render(<Button className="h-28 w-80">Cancel</Button>);
    expect(screen.getByRole('button', { name: 'Cancel' })).toHaveClass('h-28', 'w-80');
  });
});

describe('LinkButton', () => {
  it('opens external links safely in a new tab', () => {
    render(
      <LinkButton href="https://example.com" isExternal>
        Source on GitHub
      </LinkButton>,
    );
    const link = screen.getByRole('link', { name: 'Source on GitHub' });
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  });
});
