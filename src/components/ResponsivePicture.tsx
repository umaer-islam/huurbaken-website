import type { Ref } from 'react';

interface ResponsivePictureProps {
  avifSrcSet: string;
  webpSrcSet: string;
  fallbackSrc: string;
  sizes: string;
  alt: string;
  width?: number;
  height?: number;
  priority?: boolean;
  className?: string;
  imgRef?: Ref<HTMLImageElement>;
}

export function ResponsivePicture({
  avifSrcSet,
  webpSrcSet,
  fallbackSrc,
  sizes,
  alt,
  width = 1280,
  height = 960,
  priority = false,
  className = 'h-full w-full object-cover',
  imgRef,
}: ResponsivePictureProps) {
  return (
    <picture>
      <source type="image/avif" srcSet={avifSrcSet} sizes={sizes} />
      <source type="image/webp" srcSet={webpSrcSet} sizes={sizes} />
      <img
        ref={imgRef}
        src={fallbackSrc}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding="async"
        className={className}
      />
    </picture>
  );
}
