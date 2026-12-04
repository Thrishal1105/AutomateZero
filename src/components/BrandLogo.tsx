import Image from 'next/image';
import { BRAND } from '@/data/siteContent';

interface BrandLogoProps {
  variant?: 'horizontal' | 'symbol';
  size?: 'sm' | 'md' | 'lg';
  tone?: 'on-dark';
  priority?: boolean;
  className?: string;
}

const HORIZONTAL_HEIGHTS: Record<'sm' | 'md' | 'lg', string> = {
  sm: 'h-[22px] sm:h-6 lg:h-[26px]',
  md: 'h-6 sm:h-[26px] lg:h-[30px]',
  lg: 'h-7 sm:h-8 lg:h-9',
};

const SYMBOL_SIZES: Record<'sm' | 'md' | 'lg', string> = {
  sm: 'w-8 h-8',
  md: 'w-10 h-10',
  lg: 'w-14 h-14',
};

/**
 * Renders the official AutomateZero logo assets with true transparent backgrounds
 * and exact original proportions preserved across dark surfaces.
 */
export function BrandLogo({
  variant = 'horizontal',
  size = 'md',
  priority = false,
  className = '',
}: BrandLogoProps) {
  if (variant === 'symbol') {
    return (
      <span
        className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden ${SYMBOL_SIZES[size]} ${className}`}
      >
        <Image
          src={BRAND.assets.symbolLogo}
          alt="AutomateZero symbol"
          width={500}
          height={500}
          priority={priority}
          className="h-full w-full scale-[1.55] object-contain select-none"
          draggable={false}
        />
      </span>
    );
  }

  return (
    <span className={`inline-flex shrink-0 items-center ${className}`}>
      <Image
        src={BRAND.assets.horizontalLogo}
        alt="AutomateZero"
        width={1740}
        height={304}
        priority={priority}
        sizes="(max-width: 640px) 160px, 210px"
        style={{ width: 'auto' }}
        className={`${HORIZONTAL_HEIGHTS[size]} w-auto object-contain select-none transition-opacity duration-200`}
        draggable={false}
      />
    </span>
  );
}
