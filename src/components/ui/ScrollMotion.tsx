'use client';

import React, { useEffect, useRef } from 'react';
import {
  m,
  type MotionValue,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { useHasScrolled } from './useHasScrolled';

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];
const EASE_SMOOTH: [number, number, number, number] = [0.22, 1, 0.36, 1];
const CARD_SPRING = { stiffness: 135, damping: 26, mass: 0.45 };

/**
 * Editorial section badge with expanding coral/dark hairline rules.
 */
interface SectionBadgeProps {
  children: React.ReactNode;
  tone?: 'on-paper' | 'on-dark' | 'on-coral';
  align?: 'left' | 'center';
  immediate?: boolean;
  className?: string;
}

export function SectionBadge({
  children,
  tone = 'on-paper',
  align = 'left',
  immediate = false,
  className = '',
}: SectionBadgeProps) {
  const reduced = useReducedMotion();
  const isCoral = tone === 'on-coral';

  const badgeColors = isCoral
    ? 'bg-[#090909] text-white'
    : 'bg-[linear-gradient(95deg,#FF9D7E_0%,#FF7A91_52%,#FF9EB5_100%)] text-[#090909]';

  const lineRight = isCoral
    ? 'bg-[#090909]/35'
    : tone === 'on-dark'
      ? 'bg-gradient-to-r from-[#FF957A]/70 to-transparent'
      : 'bg-gradient-to-r from-[#C41E45]/55 to-transparent';

  const lineLeft = isCoral
    ? 'bg-[#090909]/35'
    : tone === 'on-dark'
      ? 'bg-gradient-to-l from-[#FF957A]/70 to-transparent'
      : 'bg-gradient-to-l from-[#C41E45]/55 to-transparent';

  if (immediate || reduced) {
    return (
      <div
        className={`inline-flex items-center gap-3.5 sm:gap-4 ${align === 'center' ? 'justify-center' : ''
          } ${className}`}
      >
        {align === 'center' && (
          <span
            aria-hidden="true"
            className={`h-[2px] w-10 sm:w-16 origin-right ${lineLeft}`}
          />
        )}
        <span
          className={`inline-flex items-center rounded-xl px-5 py-2 sm:px-6 sm:py-2.5 font-display text-lg sm:text-xl lg:text-2xl font-bold tracking-tight shadow-[0_10px_24px_-10px_rgba(9,9,9,0.3)] ${badgeColors}`}
        >
          <span>{children}</span>
        </span>
        <span
          aria-hidden="true"
          className={`h-[2px] ${align === 'center' ? 'w-10 sm:w-16' : 'w-12 sm:w-20'
            } origin-left ${lineRight}`}
        />
      </div>
    );
  }

  return (
    <div
      className={`inline-flex items-center gap-3.5 sm:gap-4 ${align === 'center' ? 'justify-center' : ''
        } ${className}`}
    >
      {align === 'center' && (
        <m.span
          aria-hidden="true"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, delay: 0.12, ease: EASE_SMOOTH }}
          className={`h-[2px] w-10 sm:w-16 origin-right ${lineLeft}`}
        />
      )}

      <m.span
        initial={{
          x: align === 'center' ? 0 : -10,
          y: align === 'center' ? 8 : 0,
        }}
        whileInView={{ x: 0, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.45, ease: EASE_SMOOTH }}
        className={`inline-flex items-center rounded-xl px-5 py-2 sm:px-6 sm:py-2.5 font-display text-lg sm:text-xl lg:text-2xl font-bold tracking-tight shadow-[0_10px_24px_-10px_rgba(9,9,9,0.3)] ${badgeColors}`}
      >
        <span>{children}</span>
      </m.span>

      <m.span
        aria-hidden="true"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.55, delay: 0.12, ease: EASE_SMOOTH }}
        className={`h-[2px] ${align === 'center' ? 'w-10 sm:w-16' : 'w-12 sm:w-20'
          } origin-left ${lineRight}`}
      />
    </div>
  );
}

/**
 * Scroll-triggered gradient highlight wipe on headline keywords.
 */
interface HighlightWipeProps {
  children: React.ReactNode;
  variant?: 'coral' | 'obsidian';
  surface?: 'light' | 'dark';
  delay?: number;
  immediate?: boolean;
}

export function HighlightWipe({
  children,
  variant = 'coral',
  surface = 'light',
  delay = 0.18,
  immediate = false,
}: HighlightWipeProps) {
  const reduced = useReducedMotion();
  const isObsidian = variant === 'obsidian';
  const targetColor = isObsidian ? '#ffffff' : '#090909';
  const initialColor = isObsidian
    ? '#090909'
    : surface === 'dark'
      ? '#ffffff'
      : '#090909';

  const bgGradient = isObsidian
    ? 'bg-[linear-gradient(95deg,#090909_0%,#18181b_100%)]'
    : 'bg-[linear-gradient(95deg,#FF9D7E_0%,#FF7A91_52%,#FF9EB5_100%)]';

  const blurGlow = isObsidian
    ? 'bg-[#090909]/25'
    : 'bg-gradient-to-r from-[#FF9B7D]/30 via-[#FF7A91]/30 to-[#FF9EB5]/30';

  const shadowClass = isObsidian
    ? 'shadow-[0_14px_30px_-12px_rgba(9,9,9,0.5)]'
    : 'shadow-[0_12px_32px_-10px_rgba(255,142,163,0.5)]';

  if (immediate) {
    const cssWipeClass = isObsidian
      ? 'az-wipe-obsidian'
      : surface === 'dark'
        ? 'az-wipe-coral-dark'
        : 'az-wipe-coral-light';

    return (
      <span className="relative inline">
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute -inset-x-1.5 -inset-y-1 rounded-2xl blur-md md:blur-xl ${blurGlow}`}
        />
        <span
          style={reduced ? { backgroundSize: '100% 100%', color: targetColor } : undefined}
          className={`relative box-decoration-clone rounded-lg sm:rounded-xl px-2 sm:px-3 py-0.5 bg-no-repeat bg-left ${bgGradient} ${shadowClass} ${reduced ? '' : cssWipeClass
            }`}
        >
          {children}
        </span>
      </span>
    );
  }

  return (
    <span className="relative inline">
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -inset-x-1.5 -inset-y-1 rounded-2xl blur-md md:blur-xl ${blurGlow}`}
      />
      <m.span
        initial={
          reduced
            ? { backgroundSize: '100% 100%', color: targetColor }
            : { backgroundSize: '0% 100%', color: initialColor }
        }
        whileInView={{ backgroundSize: '100% 100%', color: targetColor }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.72, delay, ease: EASE_SMOOTH }}
        className={`relative box-decoration-clone rounded-lg sm:rounded-xl px-2 sm:px-3 py-0.5 bg-no-repeat bg-left ${bgGradient} ${shadowClass}`}
      >
        {children}
      </m.span>
    </span>
  );
}

/**
 * Masked upward line slide for bold display headlines.
 * Keeps opacity at 1 so above-the-fold LCP text paints immediately on SSR.
 */
export function LineReveal({
  children,
  delay = 0,
  className = '',
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <span className={`block ${className}`}>
      <span
        className="block az-line-rise"
        style={delay ? { animationDelay: `${delay}s` } : undefined}
      >
        {children}
      </span>
    </span>
  );
}

/**
 * Smooth entrance reveal on scroll or immediate CSS mount (keeps opacity: 1 for LCP).
 */
export function Reveal({
  children,
  delay = 0,
  className = '',
  immediate = false,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  immediate?: boolean;
}) {
  const reduced = useReducedMotion();

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  if (immediate) {
    return (
      <div
        className={`az-line-rise ${className}`}
        style={delay ? { animationDelay: `${delay}s` } : undefined}
      >
        {children}
      </div>
    );
  }

  return (
    <m.div
      initial={{ y: 20 }}
      whileInView={{ y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.65, delay, ease: EASE_OUT_EXPO }}
      className={className}
    >
      {children}
    </m.div>
  );
}

function ScrollCardTracker({
  targetRef,
  progress,
}: {
  targetRef: React.RefObject<HTMLDivElement | null>;
  progress: MotionValue<number>;
}) {
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ['start 0.96', 'end 0.0'],
  });
  const smooth = useSpring(scrollYProgress, CARD_SPRING);

  useMotionValueEvent(smooth, 'change', (latest) => {
    progress.set(latest);
  });

  useEffect(() => {
    progress.set(smooth.get());
  }, [progress, smooth]);

  return null;
}

/**
 * Scroll-linked scale/lift/fade wrapper that keeps DOM stable and only attaches
 * Motion scroll measurement after first scroll so initial load has zero layout thrashing.
 */
export function ScrollCard({
  children,
  exitStart = 0.78,
  exitEnd = 0.99,
  className = '',
}: {
  children: React.ReactNode;
  exitStart?: number;
  exitEnd?: number;
  className?: string;
}) {
  const reduced = useReducedMotion();
  const hasScrolled = useHasScrolled();
  const ref = useRef<HTMLDivElement>(null);
  // Neutral 0.5 plateau avoids animating or re-measuring offscreen cards until scroll starts.
  const progress = useMotionValue(0.5);
  const scale = useTransform(progress, [0, 0.18, exitStart, exitEnd], [0.94, 1, 1, 0.88]);
  const y = useTransform(progress, [0, 0.18, exitStart, exitEnd], [26, 0, 0, -16]);

  return (
    <div ref={ref} className={className}>
      {hasScrolled && !reduced && <ScrollCardTracker targetRef={ref} progress={progress} />}
      <m.div
        style={reduced ? undefined : { scale, y }}
        className="h-full origin-center"
      >
        {children}
      </m.div>
    </div>
  );
}

export { OffsetCard } from './OffsetCard';
