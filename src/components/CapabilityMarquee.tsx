'use client';

import { useEffect, useRef } from 'react';
import {
  m,
  type MotionValue,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import { useHasScrolled } from './ui/useHasScrolled';

const CAPABILITIES = [
  'Business Websites',
  'Landing Pages',
  'E-Commerce',
  'Web Applications',
  'Admin Dashboards',
  'CRM Systems',
  'Technical SEO',
  'Google Business Profile',
  'Google Ads',
  'Social Media',
  'AI Video Content',
  'WhatsApp Workflows',
  'Business Automation',
];

function MarqueeRow({ hidden = false }: { hidden?: boolean }) {
  return (
    <div
      aria-hidden={hidden || undefined}
      className="flex shrink-0 items-center gap-8 sm:gap-12 pr-8 sm:pr-12"
    >
      {CAPABILITIES.map((item) => (
        <span
          key={item}
          className="inline-flex items-center gap-8 sm:gap-12"
        >
          <span className="font-display text-sm sm:text-base font-semibold uppercase tracking-[0.12em] text-[#8A8A93] hover:text-[#FF957A] transition-colors duration-200 whitespace-nowrap">
            {item}
          </span>
          <span
            aria-hidden="true"
            className="h-3.5 w-px bg-white/[0.12] select-none"
          />
        </span>
      ))}
    </div>
  );
}

function CapabilityMarqueeTracker({
  targetRef,
  progress,
}: {
  targetRef: React.RefObject<HTMLElement | null>;
  progress: MotionValue<number>;
}) {
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ['start end', 'end start'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (progress.get() !== latest) {
      progress.set(latest);
    }
  });

  useEffect(() => {
    progress.set(scrollYProgress.get());
  }, [progress, scrollYProgress]);

  return null;
}

export function CapabilityMarquee() {
  const reduced = useReducedMotion();
  const hasScrolled = useHasScrolled();
  const ref = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progress = useMotionValue(0);
  const x = useTransform(progress, [0, 1], [0, -152]);

  useEffect(() => {
    const section = ref.current;
    const track = trackRef.current;
    if (!section || !track || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      (entries) => {
        track.classList.toggle('az-paused', !entries[0]?.isIntersecting);
      },
      { rootMargin: '120px 0px' }
    );
    io.observe(section);
    return () => io.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      data-nav-surface="dark"
      aria-label="Digital capabilities"
      className="relative overflow-hidden bg-[#090909] border-t border-b border-white/[0.08] py-7 sm:py-9"
    >
      {hasScrolled && !reduced && (
        <CapabilityMarqueeTracker targetRef={ref} progress={progress} />
      )}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 sm:w-36 bg-gradient-to-r from-[#090909] to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 sm:w-36 bg-gradient-to-l from-[#090909] to-transparent"
      />
      <m.div
        style={reduced ? undefined : { x }}
        className="group flex overflow-hidden select-none"
      >
        <div
          ref={trackRef}
          className="az-marquee-track flex shrink-0 items-center group-hover:[animation-play-state:paused]"
        >
          <MarqueeRow />
          <MarqueeRow hidden />
        </div>
      </m.div>
    </section>
  );
}
