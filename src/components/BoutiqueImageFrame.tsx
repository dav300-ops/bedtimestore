import React from 'react';

export type BoutiqueImageVariant = 'hero' | 'feature' | 'portrait';

interface BoutiqueImageFrameProps {
  src: string;
  alt: string;
  variant?: BoutiqueImageVariant;
  width?: number;
  height?: number;
  srcSet?: string;
  sizes?: string;
  loading?: 'eager' | 'lazy';
  fetchPriority?: 'high' | 'low' | 'auto';
  objectFit?: 'cover' | 'contain';
  objectPosition?: string;
  className?: string;
  imgClassName?: string;
  children?: React.ReactNode;
}

export const BoutiqueImageFrame: React.FC<BoutiqueImageFrameProps> = ({
  src,
  alt,
  variant = 'portrait',
  width,
  height,
  srcSet,
  sizes,
  loading = 'lazy',
  fetchPriority,
  objectFit,
  objectPosition,
  className = '',
  imgClassName = '',
  children,
}) => {
  const frameModifier =
    variant === 'hero'
      ? 'boutique-media-frame--hero'
      : variant === 'feature'
        ? 'boutique-media-frame--feature'
        : 'boutique-media-frame--portrait';

  const imgModifier =
    objectFit === 'cover'
      ? 'boutique-media-img--cover'
      : objectFit === 'contain'
        ? 'boutique-media-img--contain'
        : variant === 'hero'
          ? 'boutique-media-img--hero'
          : 'boutique-media-img--feature';

  const imgStyle: React.CSSProperties | undefined = objectPosition
    ? { objectPosition }
    : undefined;

  return (
    <div className={`boutique-media-frame ${frameModifier} ${className}`}>
      <img
        src={src}
        srcSet={srcSet}
        sizes={sizes}
        alt={alt}
        width={width}
        height={height}
        loading={loading}
        decoding="async"
        fetchPriority={fetchPriority}
        referrerPolicy="no-referrer"
        style={imgStyle}
        className={`boutique-media-img ${imgModifier} ${imgClassName}`}
      />
      {children}
    </div>
  );
};
