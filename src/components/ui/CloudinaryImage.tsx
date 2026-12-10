'use client';

import Image, { type ImageProps } from 'next/image';
import { cloudinaryLoader, isCloudinaryUrl } from '@/lib/cloudinary';

/**
 * Client Image wrapper for Server Components and interactive frames so
 * Cloudinary URLs stream directly via `cloudinaryLoader` (`f_auto,q_auto,c_limit,w_*`)
 * without redundant Next.js server re-optimization.
 */
export function CloudinaryImage({ src, alt, ...rest }: ImageProps) {
  const useCloudinary = typeof src === 'string' && isCloudinaryUrl(src);
  return (
    <Image
      src={src}
      alt={alt}
      loader={useCloudinary ? cloudinaryLoader : undefined}
      {...rest}
    />
  );
}
