import { render, screen } from '@testing-library/react';
import { Toolbar } from './Toolbar';
import { ToolbarButton } from './ToolbarButton';

describe('ToolbarButton', () => {
  it('is named by its label even when the label is hidden', () => {
    render(
      <Toolbar aria-label="Navigation">
        <ToolbarButton icon="back" label="Back" />
        <ToolbarButton icon="home" label="Home" showLabel={false} />
      </Toolbar>,
    );
    expect(screen.getByRole('toolbar', { name: 'Navigation' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Back' })).toHaveTextContent('Back');
    expect(screen.getByRole('button', { name: 'Home' })).toHaveTextContent('');
  });

  it('fades the icon of a disabled tool', () => {
    render(<ToolbarButton icon="forward" label="Forward" disabled />);
    const button = screen.getByRole('button', { name: 'Forward' });
    expect(button).toBeDisabled();
    expect(button.querySelector('.opacity-45')).not.toBeNull();
  });
});
