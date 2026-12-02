import React, { useState } from 'react';
import { getImageAsset } from '@/data/images';
import { cn } from '@/lib/utils';

interface ResponsiveImageProps {
  assetKey: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  sizes?: string;
  priority?: boolean;
  preferOriginal?: boolean;
  fit?: 'cover' | 'cover-top' | 'contain' | 'natural';
}

export const ResponsiveImage: React.FC<ResponsiveImageProps> = ({
  assetKey,
  alt,
  className,
  imgClassName,
  sizes = '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw',
  priority = false,
  preferOriginal = false,
  fit = 'cover-top',
}) => {
  const [errored, setErrored] = useState(false);
  const asset = getImageAsset(assetKey);

  if (!asset || errored) {
    return (
      <div
        className={cn(
          'flex items-center justify-center bg-[#F4EFDF] border border-[#DCD3BE] text-xs text-[#746E63] p-4 text-center',
          className
        )}
      >
        <span>{alt || 'Archival Image'}</span>
      </div>
    );
  }

  const webpSrcSet = [
    asset.thumbnail ? `${asset.thumbnail} 400w` : null,
    asset.medium ? `${asset.medium} 800w` : null,
    asset.large ? `${asset.large} 1600w` : null,
    asset.master ? `${asset.master} 3840w` : null,
  ]
    .filter(Boolean)
    .join(', ');

  const fallbackSrc = preferOriginal
    ? asset.original
    : asset.master || asset.large || asset.webp || asset.original;

  const fitClass = {
    cover: 'h-full object-cover object-center',
    'cover-top': 'h-full object-cover object-top',
    contain: 'h-full object-contain object-center',
    natural: 'h-auto object-contain',
  }[fit];

  return (
    <picture className={cn('block overflow-hidden', className)}>
      {asset.avif && <source type="image/avif" srcSet={asset.avif} />}
      {webpSrcSet && <source type="image/webp" srcSet={webpSrcSet} sizes={sizes} />}
      <img
        src={fallbackSrc}
        alt={alt}
        width={asset.width ?? undefined}
        height={asset.height ?? undefined}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        onError={() => setErrored(true)}
        className={cn('w-full', fitClass, imgClassName)}
      />
    </picture>
  );
};
