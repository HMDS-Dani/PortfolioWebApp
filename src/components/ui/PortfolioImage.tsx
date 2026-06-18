import type { CSSProperties } from 'react';
import Image from 'next/image';

interface PortfolioImageProps {
  src: string;
  alt: string;
  fill?: boolean;
  width?: number;
  height?: number;
  className?: string;
  style?: CSSProperties;
  sizes?: string;
  priority?: boolean;
}

function isDataUri(src: string) {
  return src.startsWith('data:image');
}

/** Renders HTTP URLs via next/image and base64 data URIs via native img. */
export default function PortfolioImage({
  src,
  alt,
  fill,
  width,
  height,
  className,
  style,
  sizes,
  priority,
}: PortfolioImageProps) {
  if (isDataUri(src)) {
    const { objectFit, ...restStyle } = style ?? {};

    if (fill) {
      return (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={alt}
          className={className}
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: objectFit ?? 'cover',
            ...restStyle,
          }}
        />
      );
    }

    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        className={className}
        style={style}
      />
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill={fill}
      width={width}
      height={height}
      className={className}
      style={style}
      sizes={sizes}
      priority={priority}
    />
  );
}
