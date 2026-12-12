import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { WindowErrorBoundary } from './WindowErrorBoundary';

let shouldThrow = true;

function Flaky() {
  if (shouldThrow) throw new Error('boom');
  return <p>Working again</p>;
}

describe('WindowErrorBoundary', () => {
  it('shows the error box, and Try again renders the app afresh', async () => {
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    render(
      <WindowErrorBoundary appTitle="Pixel Paint">
        <Flaky />
      </WindowErrorBoundary>,
    );
    expect(screen.getByRole('alert')).toHaveTextContent('Pixel Paint has performed an illegal');
    shouldThrow = false;
    await userEvent.click(screen.getByRole('button', { name: 'Try again' }));
    expect(screen.getByText('Working again')).toBeInTheDocument();
    consoleError.mockRestore();
  });
});
