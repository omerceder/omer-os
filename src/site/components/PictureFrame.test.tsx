import { render, screen } from '@testing-library/react';
import { PictureFrame } from './PictureFrame';

const placeholder = { description: 'Photo placeholder', label: '[ your photo ]', icon: null };

describe('PictureFrame', () => {
  it('shows the placeholder until a picture is set', () => {
    render(<PictureFrame picture={undefined} placeholder={placeholder} width={160} height={180} />);
    expect(screen.getByRole('img', { name: 'Photo placeholder' })).toHaveTextContent(
      '[ your photo ]',
    );
  });

  it('shows the picture, sized and lazy, once it is set', () => {
    render(
      <PictureFrame
        picture={{ src: '/images/me.jpg', alt: 'Omer at his desk' }}
        placeholder={placeholder}
        width={160}
        height={180}
      />,
    );
    const image = screen.getByRole('img', { name: 'Omer at his desk' });
    expect(image).toHaveAttribute('src', '/images/me.jpg');
    expect(image).toHaveAttribute('width', '160');
    expect(image).toHaveAttribute('loading', 'lazy');
  });
});
