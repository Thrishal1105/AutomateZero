'use client';

import { useEffect, useRef } from 'react';
import { m, useReducedMotion, useTransform, type MotionValue } from 'motion/react';
import {
  Globe,
  LayoutDashboard,
  Megaphone,
  Workflow,
  Zap,
  Inbox,
  Send,
} from 'lucide-react';

interface HeroFloatingCardsProps {
  scrollProgress: MotionValue<number>;
}

const CARD_BASE_CLASS =
  'rounded-2xl border border-white/[0.11] bg-[#101012]/95 p-3.5 xl:p-4 shadow-[0_14px_30px_-14px_rgba(0,0,0,0.8)] transition-transform duration-300 hover:border-[#FF957A]/40 hover:scale-[1.04]';

function WebsitesCardInner() {
  return (
    <>
      <div className="flex items-start gap-2.5">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#FF957A]/25 bg-[#FF957A]/10 text-[#FF957A]">
          <Globe className="h-4 w-4" aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#FF957A]">
            Websites &amp; Apps
          </p>
          <p className="mt-0.5 text-[11px] leading-snug text-white/65">
            Modern business websites &amp; custom web apps.
          </p>
        </div>
      </div>

      <div className="mt-3 rounded-xl border border-white/[0.07] bg-[#0a0a0c] p-2.5 space-y-2">
        <div className="flex items-center justify-between">
          <span className="h-1.5 w-8 rounded-full bg-gradient-to-r from-[#FF9D7E] to-[#FF7A91] az-pulse-soft" />
          <span className="h-1.5 w-4 rounded-full bg-white/15" />
        </div>
        <div className="grid grid-cols-12 gap-1.5">
          <div className="col-span-7 rounded-md border border-[#FF957A]/20 bg-[#FF957A]/[0.05] p-2 space-y-1.5">
            <div className="h-1.5 w-full origin-left rounded-full bg-[#FF957A]/55 az-scale-x-pulse" />
            <div className="h-1.5 w-3/4 rounded-full bg-white/20" />
          </div>
          <div className="col-span-5 rounded-md border border-white/[0.08] bg-white/[0.03] p-2 space-y-1.5">
            <div className="h-1.5 w-full rounded-full bg-white/25" />
            <div
              className="h-1.5 w-2/3 rounded-full bg-[#FF7A91]/60 az-pulse-soft"
              style={{ animationDelay: '0.4s' }}
            />
          </div>
        </div>
      </div>
    </>
  );
}

function BusinessToolsCardInner() {
  const linePath = 'M 10 39 Q 72 34, 114 25 T 166 14';
  const areaPath = `${linePath} L 166 46 L 10 46 Z`;

  return (
    <>
      <div className="flex items-start gap-2.5">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#FF8EA3]/25 bg-[#FF8EA3]/10 text-[#FF8EA3]">
          <LayoutDashboard className="h-4 w-4" aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#FF8EA3]">
            Business Solutions
          </p>
          <p className="mt-0.5 text-[11px] leading-snug text-white/65">
            Admin panels, CRM &amp; enquiry organization.
          </p>
        </div>
      </div>

      <div className="relative mt-3 rounded-xl border border-white/[0.07] bg-[#0a0a0c] px-3 py-2.5 overflow-hidden">
        <div className="relative">
          <svg viewBox="0 0 180 48" className="w-full h-11 overflow-visible" aria-hidden="true">
            <defs>
              <linearGradient id="az-biz-line" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#FF9D7E" />
                <stop offset="100%" stopColor="#FF7A91" />
              </linearGradient>
              <linearGradient id="az-biz-area" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#FF8EA3" stopOpacity="0.26" />
                <stop offset="100%" stopColor="#FF8EA3" stopOpacity="0" />
              </linearGradient>
            </defs>

            {/* Subtle baseline guide */}
            <path
              d={linePath}
              fill="none"
              stroke="rgba(255, 157, 126, 0.1)"
              strokeWidth="1.4"
              strokeLinecap="round"
            />

            {/* Soft gradient fill */}
            <path
              d={areaPath}
              fill="url(#az-biz-area)"
              className="az-svg-area"
            />

            {/* Soft luminous glow trail */}
            <path
              d={linePath}
              fill="none"
              stroke="url(#az-biz-line)"
              strokeOpacity="0.28"
              strokeWidth="5"
              strokeLinecap="round"
            />

            {/* Primary minimalist flowing vector line */}
            <path
              d={linePath}
              fill="none"
              stroke="url(#az-biz-line)"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </svg>

          {/* GPU-composited reveal curtain (avoids stroke-dashoffset repaints) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[#0a0a0c] origin-right az-chart-curtain will-change-transform"
          />

          {/* Composited glowing endpoint dot & halo at (166, 14) on 180x48 viewBox */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute az-svg-endpoint will-change-transform"
            style={{ left: '92.2%', top: '29.2%' }}
          >
            <span className="absolute -inset-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FF8EA3]/30" />
            <span className="absolute h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#FF9D7E]/80 az-svg-ring" />
            <span className="absolute h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FF9D7E]" />
          </span>
        </div>
      </div>
    </>
  );
}

function AutomationCardInner() {
  const nodes = [
    { icon: Inbox, label: 'Capture', pulseClass: 'az-node-pulse-0' },
    { icon: Zap, label: 'Organize', pulseClass: 'az-node-pulse-1' },
    { icon: Send, label: 'Follow Up', pulseClass: 'az-node-pulse-2' },
  ];

  return (
    <>
      <div className="flex items-start gap-2.5">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#FF957A]/25 bg-[#FF957A]/10 text-[#FF957A]">
          <Workflow className="h-4 w-4" aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#FF957A]">
            AI &amp; Automation
          </p>
          <p className="mt-0.5 text-[11px] leading-snug text-white/65">
            WhatsApp workflows &amp; automated follow-ups.
          </p>
        </div>
      </div>

      <div className="mt-3 rounded-xl border border-white/[0.07] bg-[#0a0a0c] px-3 py-3">
        <div className="relative flex items-center justify-between gap-2">
          <div
            aria-hidden="true"
            className="absolute inset-x-4 top-1/2 h-[1.5px] -translate-y-1/2 bg-white/12 overflow-hidden"
          >
            <div className="h-full w-1/2 bg-gradient-to-r from-transparent via-[#FF957A] to-transparent az-beam-travel" />
          </div>

          {nodes.map((node) => {
            const Icon = node.icon;
            return (
              <div
                key={node.label}
                className={`relative z-10 flex h-8 w-8 items-center justify-center rounded-lg border border-[#FF957A]/30 bg-[#141418] text-[#FF957A] ${node.pulseClass}`}
                title={node.label}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}

function DigitalMarketingCardInner() {
  const linePath = 'M 10 40 C 48 39, 68 31, 96 24 C 124 17, 144 12, 168 11';
  const areaPath = `${linePath} L 168 46 L 10 46 Z`;

  return (
    <>
      <div className="flex items-start gap-2.5">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#FF8EA3]/25 bg-[#FF8EA3]/10 text-[#FF8EA3]">
          <Megaphone className="h-4 w-4" aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#FF8EA3]">
            Digital Marketing
          </p>
          <p className="mt-0.5 text-[11px] leading-snug text-white/65">
            SEO, Google Ads &amp; online visibility.
          </p>
        </div>
      </div>

      <div className="relative mt-3 rounded-xl border border-white/[0.07] bg-[#0a0a0c] px-3 py-2.5 overflow-hidden">
        <div className="relative">
          <svg viewBox="0 0 180 48" className="w-full h-11 overflow-visible" aria-hidden="true">
            <defs>
              <linearGradient id="az-mkt-line" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#FF7A91" />
                <stop offset="100%" stopColor="#FFA489" />
              </linearGradient>
              <linearGradient id="az-mkt-area" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#FF8EA3" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#FF8EA3" stopOpacity="0" />
              </linearGradient>
            </defs>

            {/* Subtle baseline guide */}
            <path
              d={linePath}
              fill="none"
              stroke="rgba(255, 142, 163, 0.1)"
              strokeWidth="1.4"
              strokeLinecap="round"
            />

            {/* Soft gradient fill */}
            <path
              d={areaPath}
              fill="url(#az-mkt-area)"
              className="az-svg-area-delayed"
            />

            {/* Soft luminous glow trail */}
            <path
              d={linePath}
              fill="none"
              stroke="url(#az-mkt-line)"
              strokeOpacity="0.28"
              strokeWidth="5"
              strokeLinecap="round"
            />

            {/* Primary minimalist flowing vector S-curve */}
            <path
              d={linePath}
              fill="none"
              stroke="url(#az-mkt-line)"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </svg>

          {/* GPU-composited reveal curtain */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[#0a0a0c] origin-right az-chart-curtain-delayed will-change-transform"
          />

          {/* Mid-curve progress dot at (96, 24) */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FF9EB5] az-svg-mid-delayed"
            style={{ left: '53.3%', top: '50%' }}
          />

          {/* Composited glowing endpoint dot & halo at (168, 11) */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute az-svg-endpoint-delayed will-change-transform"
            style={{ left: '93.3%', top: '22.9%' }}
          >
            <span className="absolute -inset-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FFA489]/30" />
            <span className="absolute h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#FFA489]/80 az-svg-ring-delayed" />
            <span className="absolute h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FFA489]" />
          </span>
        </div>
      </div>
    </>
  );
}

/**
 * Desktop & laptop full-screen animated orbital UI cards representing
 * AutomateZero's 4 core capabilities, hidden on mobile and tablet.
 */
export function HeroFloatingCards({ scrollProgress }: HeroFloatingCardsProps) {
  const reduced = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      (entries) => {
        el.classList.toggle('az-paused', !entries[0]?.isIntersecting);
      },
      { threshold: 0.01 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const cardOpacity = useTransform(scrollProgress, [0, 0.78], [1, 0.08]);

  const tlX = useTransform(scrollProgress, [0, 0.85], [0, -52]);
  const tlY = useTransform(scrollProgress, [0, 0.85], [0, -30]);

  const trX = useTransform(scrollProgress, [0, 0.85], [0, 52]);
  const trY = useTransform(scrollProgress, [0, 0.85], [0, -30]);

  const blX = useTransform(scrollProgress, [0, 0.85], [0, -48]);
  const blY = useTransform(scrollProgress, [0, 0.85], [0, 32]);

  const brX = useTransform(scrollProgress, [0, 0.85], [0, 48]);
  const brY = useTransform(scrollProgress, [0, 0.85], [0, 32]);

  return (
    <div
      ref={containerRef}
      className="pointer-events-none hidden lg:block absolute inset-0 z-20 mx-auto max-w-[1440px]"
    >
      {/* Top-Left: Websites & Apps */}
      <m.div
        style={
          reduced
            ? undefined
            : { x: tlX, y: tlY, opacity: cardOpacity, willChange: 'transform, opacity', contain: 'layout style' }
        }
        className="pointer-events-auto absolute top-[21%] left-[2%] xl:left-[4.5%] w-[206px] xl:w-[234px]"
      >
        <div className="az-float-up-slow" style={{ animationDelay: '0.4s' }}>
          <div className={`${CARD_BASE_CLASS} -rotate-4 hover:-rotate-[1.5deg]`}>
            <WebsitesCardInner />
          </div>
        </div>
      </m.div>

      {/* Top-Right: Business Solutions */}
      <m.div
        style={
          reduced
            ? undefined
            : { x: trX, y: trY, opacity: cardOpacity, willChange: 'transform, opacity', contain: 'layout style' }
        }
        className="pointer-events-auto absolute top-[21%] right-[2%] xl:right-[4.5%] w-[206px] xl:w-[234px]"
      >
        <div className="az-float-down-slow" style={{ animationDelay: '0.6s' }}>
          <div className={`${CARD_BASE_CLASS} rotate-[3.5deg] hover:rotate-[1.5deg]`}>
            <BusinessToolsCardInner />
          </div>
        </div>
      </m.div>

      {/* Bottom-Left: AI & Automation */}
      <m.div
        style={
          reduced
            ? undefined
            : { x: blX, y: blY, opacity: cardOpacity, willChange: 'transform, opacity', contain: 'layout style' }
        }
        className="pointer-events-auto absolute bottom-[9%] left-[4%] xl:left-[7.5%] w-[212px] xl:w-[238px]"
      >
        <div className="az-float-down-slow" style={{ animationDelay: '0.9s' }}>
          <div className={`${CARD_BASE_CLASS} rotate-[3.2deg] hover:rotate-1`}>
            <AutomationCardInner />
          </div>
        </div>
      </m.div>

      {/* Bottom-Right: Digital Marketing */}
      <m.div
        style={
          reduced
            ? undefined
            : { x: brX, y: brY, opacity: cardOpacity, willChange: 'transform, opacity', contain: 'layout style' }
        }
        className="pointer-events-auto absolute bottom-[9%] right-[4%] xl:right-[7.5%] w-[212px] xl:w-[238px]"
      >
        <div className="az-float-up-slow" style={{ animationDelay: '0.7s' }}>
          <div className={`${CARD_BASE_CLASS} -rotate-[3.5deg] hover:-rotate-1`}>
            <DigitalMarketingCardInner />
          </div>
        </div>
      </m.div>
    </div>
  );
}
