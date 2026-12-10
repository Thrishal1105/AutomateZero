import type { ImageLoaderProps } from 'next/image';

const CLOUDINARY_UPLOAD_SEGMENT = '/image/upload/';

/**
 * Centralized Cloudinary media URLs. Keeping raw upload URLs here allows
 * loader-based responsive width, format (`f_auto`), and quality (`q_auto`)
 * transforms without exposing API secrets or modifying UI components.
 */
export const CLOUDINARY_MEDIA = {
  founders: {
    thrishal:
      'https://res.cloudinary.com/dalmvzwgj/image/upload/v1783519401/Gemini_fmvcz1.jpg',
    srinivas:
      'https://res.cloudinary.com/dalmvzwgj/image/upload/v1796117702/1794401989678_fnbu6b.png',
  },
  projects: {
    // Attach Cloudinary URLs when verified project screenshots are provided.
    photoStudio: null as string | null,
    jewelleryConcept: null as string | null,
  },
} as const;

export function isCloudinaryUrl(src: string): boolean {
  return src.startsWith('https://res.cloudinary.com/') && src.includes(CLOUDINARY_UPLOAD_SEGMENT);
}

/**
 * Inserts non-destructive Cloudinary optimization parameters (`f_auto,q_auto,c_limit,w_<width>`)
 * immediately after `/image/upload/`. Returns non-Cloudinary paths unchanged.
 */
export function buildCloudinaryUrl(src: string, width: number): string {
  if (!isCloudinaryUrl(src)) {
    return src;
  }

  const safeWidth = Math.max(16, Math.round(width));
  const [prefix, rest] = src.split(CLOUDINARY_UPLOAD_SEGMENT);
  if (!rest) {
    return src;
  }

  // Avoid duplicating transforms if a caller passed an already-transformed URL
  const cleanedRest = rest.replace(/^(?:[a-z]+_[^/]+,)*[a-z]+_[^/]+\/(?=v\d+\/)/i, '');
  return `${prefix}${CLOUDINARY_UPLOAD_SEGMENT}f_auto,q_auto,c_limit,w_${safeWidth}/${cleanedRest}`;
}

/**
 * Next.js Image loader that delegates format negotiation, perceptual quality,
 * and responsive resizing directly to Cloudinary without double compression.
 */
export function cloudinaryLoader({ src, width }: ImageLoaderProps): string {
  return buildCloudinaryUrl(src, width);
}
