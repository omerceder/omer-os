import { render } from '@testing-library/react';
import { PixelIcon } from './PixelIcon';
import { ICON_KINDS, ICON_SHAPES } from './icons';

describe('PixelIcon', () => {
  it.each(ICON_KINDS)('draws %s on the 16×16 grid as a decorative svg', (kind) => {
    const { container } = render(<PixelIcon kind={kind} size={32} />);
    const svg = container.querySelector('svg');
    expect(svg).toHaveAttribute('viewBox', '0 0 16 16');
    expect(svg).toHaveAttribute('aria-hidden', 'true');
    expect(svg?.children).toHaveLength(ICON_SHAPES[kind].elements.length);
  });

  it('keeps crisp edges for pixel icons and anti-aliasing where the design has it', () => {
    const { container: crisp } = render(<PixelIcon kind="pc" size={16} />);
    const { container: smooth } = render(<PixelIcon kind="check" size={16} />);
    expect(crisp.querySelector('svg')).toHaveAttribute('shape-rendering', 'crispEdges');
    expect(smooth.querySelector('svg')).not.toHaveAttribute('shape-rendering');
  });

  it('sizes the wrapper from the size prop', () => {
    const { container } = render(<PixelIcon kind="pc" size={24} />);
    expect(container.firstElementChild).toHaveClass('size-24');
  });
});
