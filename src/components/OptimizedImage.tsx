import { ImgHTMLAttributes } from 'react';

interface OptimizedImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  width: number;
  height: number;
  priority?: boolean;
  webpSrcSet?: string;
}

function toWebpSrc(src: string): string {
  return src.replace(/\.(jpg|jpeg|png)$/i, '.webp');
}

export function OptimizedImage({
  src,
  alt,
  width,
  height,
  priority = false,
  webpSrcSet,
  sizes,
  loading,
  decoding,
  fetchPriority,
  ...rest
}: OptimizedImageProps) {
  const webpSrc = toWebpSrc(src);
  const resolvedSourceSrcSet = webpSrcSet ?? (webpSrc !== src ? webpSrc : undefined);

  return (
    <picture className="contents">
      {resolvedSourceSrcSet && (
        <source srcSet={resolvedSourceSrcSet} sizes={sizes} type="image/webp" />
      )}
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes={sizes}
        loading={loading ?? (priority ? 'eager' : 'lazy')}
        decoding={decoding ?? (priority ? undefined : 'async')}
        fetchPriority={fetchPriority ?? (priority ? 'high' : undefined)}
        {...rest}
      />
    </picture>
  );
}
