import type { ReactElement } from 'react';
import type { Picture } from '@/content/types';
import { cn } from '@/lib/cn';
import { ImagePlaceholder, type ImagePlaceholderProps } from './ImagePlaceholder';

export interface PictureFrameProps {
  /** The picture from content.ts; while it is missing, the grey placeholder stands in. */
  picture: Picture | undefined;
  placeholder: Omit<ImagePlaceholderProps, 'className'>;
  /**
   * The frame's own proportions, as `width`/`height` attributes so the page doesn't jump while
   * the picture loads. The frame's classes still decide its size on screen.
   */
  width: number;
  height: number;
  /** For a picture on the first screen, which shouldn't wait to load. */
  isEager?: boolean | undefined;
  className?: string | undefined;
}

/**
 * A photo or screenshot in the placeholder's frame: same border and size, cropped to fill it.
 * `w-full min-w-0` let the frame's classes size the picture rather than its `width` attribute.
 */
export function PictureFrame({
  picture,
  placeholder,
  width,
  height,
  isEager = false,
  className,
}: PictureFrameProps): ReactElement {
  if (!picture) return <ImagePlaceholder {...placeholder} className={className} />;
  return (
    <img
      src={picture.src}
      alt={picture.alt}
      width={width}
      height={height}
      loading={isEager ? 'eager' : 'lazy'}
      decoding="async"
      className={cn(
        'box-border block h-auto w-full min-w-0 border-ridge border-face object-cover',
        className,
      )}
    />
  );
}
