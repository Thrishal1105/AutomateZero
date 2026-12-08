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
import { ArrowRight } from 'lucide-react';
import { BRAND, HERO_CONTENT } from '@/data/siteContent';
import { HeroFloatingCards } from './HeroFloatingCards';
import { Button } from './ui/Button';
import { HighlightWipe, LineReveal, Reveal } from './ui/ScrollMotion';
import { useHasScrolled } from './ui/useHasScrolled';

function HeroScrollTracker({
  targetRef,
  progress,
}: {
  targetRef: React.RefObject<HTMLElement | null>;
  progress: MotionValue<number>;
}) {
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ['start start', 'end start'],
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

export function HeroSection() {
  const reduced = useReducedMotion();
  const hasScrolled = useHasScrolled();
  const heroRef = useRef<HTMLElement>(null);
  const heroSpring = useMotionValue(0);

  const heroOpacity = useTransform(heroSpring, [0, 0.85], [1, 0.65]);
  const heroY = useTransform(heroSpring, [0, 0.85], [0, 44]);

  return (
    <section
      ref={heroRef}
      id="top"
      data-nav-surface="dark"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-[#090909] text-white min-h-[640px] lg:min-h-screen flex items-center justify-center"
    >
      {hasScrolled && !reduced && (
        <HeroScrollTracker targetRef={heroRef} progress={heroSpring} />
      )}

      {/* Dotted matrix grid with radial vignette overlay (avoids mask-image re-compositing) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-y-16 inset-x-0 bg-[radial-gradient(rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:24px_24px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-y-16 inset-x-0 bg-[radial-gradient(ellipse_78%_68%_at_50%_46%,transparent_30%,#090909_100%)]"
      />

      {/* Ambient coral-rose radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 inset-x-0 h-[38rem] bg-[radial-gradient(ellipse_58%_50%_at_50%_42%,rgba(255,155,125,0.14),rgba(255,142,163,0.08)_46%,transparent_76%)]"
      />

      {/* Concentric orbital rings */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <div className="h-[34rem] w-[34rem] sm:h-[46rem] sm:w-[46rem] lg:h-[58rem] lg:w-[58rem] rounded-full border border-white/[0.055]" />
        <div className="absolute h-[23rem] w-[23rem] sm:h-[32rem] sm:w-[32rem] lg:h-[41rem] lg:w-[41rem] rounded-full border border-[#FF957A]/[0.085]" />
      </div>

      {/* Full-Screen Desktop/Laptop Animated Orbital Floating Cards (hidden on mobile & tablet) */}
      <HeroFloatingCards scrollProgress={heroSpring} />

      <div className="relative z-20 mx-auto w-full max-w-4xl px-5 sm:px-8 pt-36 pb-20 sm:pt-40 sm:pb-24 lg:pt-44 lg:pb-28">
        {/* Centered Original AutomateZero Hero Copy with Smooth Scroll Lift */}
        <m.div
          style={
            reduced
              ? undefined
              : { opacity: heroOpacity, y: heroY, willChange: 'transform, opacity' }
          }
          className="mx-auto max-w-2xl text-center"
        >
          <h1
            id="hero-heading"
            className="font-display text-[clamp(2.2rem,4.7vw,3.95rem)] font-bold tracking-[-0.03em] leading-[1.09] text-white"
          >
            <LineReveal delay={0.08}>We Build Digital Solutions </LineReveal>
            <LineReveal delay={0.16} className="py-2 -my-1 px-2 -mx-2">
              <span>That </span>
              <HighlightWipe variant="coral" surface="dark" immediate delay={0.34}>
                Move Your Business Forward.
              </HighlightWipe>
            </LineReveal>
          </h1>

          <Reveal immediate delay={0.24}>
            <p className="mt-6 mx-auto max-w-2xl text-sm sm:text-base lg:text-[17px] leading-relaxed text-white/68">
              {HERO_CONTENT.supportingCopy}
            </p>
          </Reveal>

          <Reveal
            immediate
            delay={0.3}
            className="mt-8 sm:mt-9 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-3.5"
          >
            <Button
              to="/"
              hash="contact"
              variant="primary"
              size="lg"
              className="w-full sm:w-auto"
            >
              <span>{HERO_CONTENT.primaryCta}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button
              to="/work"
              variant="secondary-dark"
              size="lg"
              className="w-full sm:w-auto"
            >
              <span>{HERO_CONTENT.secondaryCta}</span>
            </Button>
          </Reveal>

          <Reveal immediate delay={0.36}>
            <p className="mt-8 font-mono text-xs text-white/60">
              {BRAND.tagline}
            </p>
          </Reveal>
        </m.div>
      </div>
    </section>
  );
}
