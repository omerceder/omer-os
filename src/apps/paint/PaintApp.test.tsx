import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { PaintApp } from './PaintApp';

function pathsIn(container: HTMLElement, hex: string): string[] {
  return [...container.querySelectorAll(`path[fill="${hex}"]`)].map(
    (path) => path.getAttribute('d') ?? '',
  );
}

beforeAll(() => {
  // jsdom has no layout or pointer capture: give the canvas its real size.
  Element.prototype.setPointerCapture = () => undefined;
  SVGElement.prototype.getBoundingClientRect = () => new DOMRect(0, 0, 520, 330);
});

describe('PaintApp', () => {
  it('draws in the picked colour, shows the position, and the eraser double-click clears', async () => {
    const user = userEvent.setup();
    const { container } = render(<PaintApp />);
    await user.click(screen.getByRole('radio', { name: 'Colour #ff0000' }));
    expect(screen.getByRole('radio', { name: 'Colour #ff0000' })).toHaveAttribute(
      'aria-checked',
      'true',
    );

    const canvas = screen.getByRole('img', { name: /Drawing canvas/ });
    fireEvent.pointerDown(canvas, { clientX: 10, clientY: 10, pointerId: 1 });
    fireEvent.pointerMove(canvas, { clientX: 20, clientY: 10, pointerId: 1 });
    fireEvent.pointerUp(canvas);
    expect(screen.getByText('20,10')).toBeInTheDocument();
    expect(pathsIn(container, '#ff0000').some((d) => d.includes('M9 9h2v2h-2z'))).toBe(true);

    await user.dblClick(screen.getByRole('radio', { name: 'Eraser' }));
    expect(screen.getByRole('radio', { name: 'Eraser' })).toHaveAttribute('aria-checked', 'true');
    expect(pathsIn(container, '#ff0000').some((d) => d.includes('M9 9'))).toBe(false);
  });
});
