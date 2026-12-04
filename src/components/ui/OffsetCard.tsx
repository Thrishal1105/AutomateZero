import React from 'react';

/**
 * Signature AutomateZero offset coral-pink layered shadow + 1.5px gradient-rim card.
 * Server-compatible pure markup so static cards don't require client hydration.
 */
interface OffsetCardProps {
  children: React.ReactNode;
  tone?: 'dark' | 'light';
  className?: string;
  innerClassName?: string;
  as?: 'div' | 'article';
}

export function OffsetCard({
  children,
  tone = 'light',
  className = '',
  innerClassName = '',
  as = 'div',
}: OffsetCardProps) {
  const InnerTag = as;
  const isDark = tone === 'dark';

  const rimClass = isDark
    ? 'bg-gradient-to-br from-[#FF9B7D]/65 via-[#FF8EA3]/45 to-white/25 shadow-[0_28px_70px_-28px_rgba(9,9,9,0.45)]'
    : 'bg-gradient-to-br from-[#FF9B7D]/65 via-[#FF8EA3]/45 to-black/15 shadow-[0_18px_46px_-26px_rgba(9,9,9,0.22)]';

  const surfaceClass = isDark
    ? 'bg-[#0d0d0d] text-white'
    : 'bg-white text-[#090909]';

  return (
    <div className={`group relative pr-2 pb-2 sm:pr-2.5 sm:pb-2.5 ${className}`}>
      <div
        aria-hidden="true"
        className="absolute inset-0 top-2 left-2 sm:top-2.5 sm:left-2.5 rounded-3xl bg-gradient-to-br from-[#FF9B7D]/70 via-[#FF8897]/55 to-[#FF9EB5]/70 opacity-80 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
      />
      <div className={`relative h-full rounded-3xl p-[1.5px] ${rimClass}`}>
        <InnerTag
          data-surface={tone}
          className={`relative h-full rounded-[calc(1.5rem-1.5px)] overflow-hidden ${surfaceClass} ${innerClassName}`}
        >
          {children}
        </InnerTag>
      </div>
    </div>
  );
}
