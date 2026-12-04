'use client';

import { useEffect, useRef } from 'react';
import {
  AnimatePresence,
  m,
  type MotionValue,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { ArrowRight, Check } from 'lucide-react';
import { SERVICE_CATEGORIES } from '@/data/siteContent';
import { useUIState } from '@/context/UIStateContext';
import { Button } from './ui/Button';
import { HighlightWipe, Reveal, SectionBadge } from './ui/ScrollMotion';
import { useHasScrolled } from './ui/useHasScrolled';

const SERVICES_SPRING = { stiffness: 120, damping: 24, mass: 0.45 };

function ServicesScrollTracker({
  targetRef,
  progress,
}: {
  targetRef: React.RefObject<HTMLElement | null>;
  progress: MotionValue<number>;
}) {
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ['start 0.95', 'start 0.32'],
  });
  const smooth = useSpring(scrollYProgress, SERVICES_SPRING);

  useMotionValueEvent(smooth, 'change', (latest) => {
    progress.set(latest);
  });

  useEffect(() => {
    progress.set(smooth.get());
  }, [progress, smooth]);

  return null;
}

export function ServicesSection() {
  const reduced = useReducedMotion();
  const hasScrolled = useHasScrolled();
  const { selectedServiceTab: activeServiceId, setSelectedServiceTab: setActiveServiceId } =
    useUIState();

  const servicesRef = useRef<HTMLElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const servicesSpring = useMotionValue(0);
  const bannerY = useTransform(servicesSpring, [0, 1], [-16, 0]);
  const panelY = useTransform(servicesSpring, [0, 1], [48, 0]);
  const panelScale = useTransform(servicesSpring, [0, 1], [0.96, 1]);

  const activeService =
    SERVICE_CATEGORIES.find((s) => s.id === activeServiceId) ?? SERVICE_CATEGORIES[0];

  return (
    <section
      ref={servicesRef}
      id="services"
      aria-labelledby="services-heading"
      className="scroll-mt-20 bg-[#f4f4ec] pb-20 sm:pb-28 overflow-x-clip"
    >
      {hasScrolled && !reduced && (
        <ServicesScrollTracker targetRef={servicesRef} progress={servicesSpring} />
      )}

      <div
        data-nav-surface="coral"
        className="bg-gradient-to-br from-[#FFA88C] via-[#FF8EA3] to-[#FFA6B8] px-5 sm:px-8 pt-16 pb-24 sm:pt-20 sm:pb-28"
      >
        <m.div
          style={reduced ? undefined : { y: bannerY }}
          className="mx-auto max-w-5xl text-center"
        >
          <Reveal>
            <SectionBadge tone="on-coral" align="center">
              Our Services
            </SectionBadge>
            <h2
              id="services-heading"
              className="mt-6 font-display text-4xl sm:text-5xl lg:text-[3.75rem] font-bold tracking-tight leading-[1.1] text-[#090909]"
            >
              Everything Your Business Needs{' '}
              <HighlightWipe variant="obsidian">to Move Forward.</HighlightWipe>
            </h2>
            <p className="mt-4 mx-auto max-w-2xl text-base sm:text-lg leading-relaxed text-[#090909]/75">
              We bring together technology, creativity, and digital strategy to support different stages of your business journey.
            </p>
          </Reveal>

          {/* Interactive pill tabs */}
          <Reveal delay={0.08} className="mt-8">
            <div
              role="tablist"
              aria-label="AutomateZero service categories"
              className="inline-flex flex-wrap items-center justify-center gap-2 sm:gap-2.5"
            >
              {SERVICE_CATEGORIES.map((service, idx) => {
                const selected = service.id === activeService.id;
                return (
                  <button
                    key={service.id}
                    ref={(el) => {
                      tabRefs.current[idx] = el;
                    }}
                    type="button"
                    role="tab"
                    id={`home-tab-${service.id}`}
                    aria-selected={selected}
                    aria-controls={`home-panel-${service.id}`}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => setActiveServiceId(service.id)}
                    onKeyDown={(e) => {
                      let nextIndex: number | null = null;
                      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
                        nextIndex = (idx + 1) % SERVICE_CATEGORIES.length;
                      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
                        nextIndex =
                          (idx - 1 + SERVICE_CATEGORIES.length) % SERVICE_CATEGORIES.length;
                      } else if (e.key === 'Home') {
                        nextIndex = 0;
                      } else if (e.key === 'End') {
                        nextIndex = SERVICE_CATEGORIES.length - 1;
                      }
                      if (nextIndex !== null) {
                        e.preventDefault();
                        const target = SERVICE_CATEGORIES[nextIndex];
                        setActiveServiceId(target.id);
                        tabRefs.current[nextIndex]?.focus();
                      }
                    }}
                    className={`rounded-full px-3.5 py-2 sm:px-5 sm:py-2.5 text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer whitespace-nowrap ${selected
                      ? 'bg-[#090909] text-white shadow-sm'
                      : 'bg-white text-[#090909] hover:bg-white/90 shadow-[0_1px_2px_rgba(9,9,9,0.06)]'
                      }`}
                  >
                    {service.shortTitle}
                  </button>
                );
              })}
            </div>
          </Reveal>
        </m.div>
      </div>

      {/* Overlapping Floating Dark Panel */}
      <m.div
        style={reduced ? undefined : { y: panelY, scale: panelScale }}
        className="mx-auto max-w-6xl px-5 sm:px-8 -mt-14 sm:-mt-16 origin-top"
      >
        <AnimatePresence mode="wait">
          <m.div
            key={activeService.id}
            role="tabpanel"
            id={`home-panel-${activeService.id}`}
            aria-labelledby={`home-tab-${activeService.id}`}
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? { opacity: 1 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-3xl bg-[#0d0d0d] text-white border border-white/[0.1] p-5 sm:p-9 lg:p-11 shadow-[0_28px_70px_-24px_rgba(9,9,9,0.45)]"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-12 items-start">
              <div className="lg:col-span-6">
                <span className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-[#FF957A]">
                  {activeService.shortTitle}
                </span>
                <h3 className="mt-3 font-display text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight leading-[1.12] text-white">
                  {activeService.title}
                </h3>
                <p className="mt-4 text-sm sm:text-base leading-relaxed text-white/75">
                  {activeService.pageCopy}
                </p>
                <div className="mt-6 pt-5 border-t border-white/10">
                  <p className="text-sm leading-relaxed text-white/65">
                    <span className="font-semibold text-white">Business Value: </span>
                    {activeService.benefit}
                  </p>
                </div>
                <div className="mt-7 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
                  <Button
                    to="/"
                    hash="contact"
                    preselectService={activeService.id}
                    variant="primary"
                    size="md"
                    className="w-full sm:w-auto"
                  >
                    <span>{activeService.ctaLabel}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </div>
              </div>

              <div className="lg:col-span-6 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-5 sm:p-7">
                <div className="pb-4 border-b border-white/[0.08]">
                  <span className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-white/55">
                    Included Scope
                  </span>
                </div>
                <ul className="mt-5 space-y-4">
                  {activeService.services.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3.5 text-sm sm:text-[15px] leading-relaxed text-white/85"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#FF957A]/35 bg-[#FF957A]/12 text-[#FF957A]"
                      >
                        <Check className="h-3 w-3" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </m.div>
        </AnimatePresence>
      </m.div>
    </section>
  );
}
