'use client';

import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import { m, useReducedMotion } from 'motion/react';

const EASE_SMOOTH: [number, number, number, number] = [0.22, 1, 0.36, 1];
const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect;

const REDUCED_QUERY = '(prefers-reduced-motion: reduce)';

function subscribeReducedMotion(callback: () => void) {
  if (typeof window === 'undefined' || !window.matchMedia) return () => { };
  const mq = window.matchMedia(REDUCED_QUERY);
  mq.addEventListener('change', callback);
  return () => mq.removeEventListener('change', callback);
}

function getReducedMotionClient() {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia(REDUCED_QUERY).matches;
}

function useHydrationSafeReducedMotion() {
  const motionReduced = useReducedMotion();
  const osReduced = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionClient,
    () => false
  );
  const hydrated = useSyncExternalStore(
    () => () => { },
    () => true,
    () => false
  );
  return hydrated && (Boolean(motionReduced) || osReduced);
}

interface HighlightControllerEntry {
  el: HTMLElement;
  isVisible: () => boolean;
  applyProgress: (progress: number) => void;
}

const activeHighlightEntries = new Set<HighlightControllerEntry>();
let scrollRafId: number | null = null;
let listenersBound = false;

function clamp01(value: number) {
  return value < 0 ? 0 : value > 1 ? 1 : value;
}

function flushHighlightProgress() {
  scrollRafId = null;
  const vh = window.innerHeight || 900;
  const startY = vh * 0.88;
  const endY = vh * 0.42;
  const span = Math.max(startY - endY, 1);
  const docHeight = document.documentElement.scrollHeight;
  const atPageBottom = window.scrollY + vh >= docHeight - 6;

  // Phase 1: Batch layout reads for visible/near-viewport entries only
  const measurements: Array<{ entry: HighlightControllerEntry; top: number }> = [];
  activeHighlightEntries.forEach((entry) => {
    if (!entry.isVisible()) return;
    const rect = entry.el.getBoundingClientRect();
    measurements.push({ entry, top: rect.top });
  });

  // Phase 2: Batch GPU compositor writes with zero interleaved layout reads
  for (let i = 0; i < measurements.length; i++) {
    const { entry, top } = measurements[i];
    let progress = clamp01((startY - top) / span);
    if (atPageBottom && top < vh) {
      progress = Math.max(progress, clamp01((vh - top) / (vh * 0.35)));
    }
    entry.applyProgress(progress);
  }
}

function scheduleHighlightFlush() {
  if (scrollRafId !== null || typeof window === 'undefined') return;
  scrollRafId = window.requestAnimationFrame(flushHighlightProgress);
}

function registerHighlightEntry(entry: HighlightControllerEntry) {
  activeHighlightEntries.add(entry);
  if (!listenersBound && typeof window !== 'undefined') {
    window.addEventListener('scroll', scheduleHighlightFlush, { passive: true });
    window.addEventListener('resize', scheduleHighlightFlush, { passive: true });
    listenersBound = true;
  }
  scheduleHighlightFlush();

  return () => {
    activeHighlightEntries.delete(entry);
    if (activeHighlightEntries.size === 0 && listenersBound && typeof window !== 'undefined') {
      window.removeEventListener('scroll', scheduleHighlightFlush);
      window.removeEventListener('resize', scheduleHighlightFlush);
      listenersBound = false;
      if (scrollRafId !== null) {
        window.cancelAnimationFrame(scrollRafId);
        scrollRafId = null;
      }
    }
  };
}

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
 * Scroll-linked progressive left-to-right background fill & synchronized text color
 * highlight on headline keywords. Uses GPU-composited transform: scaleX() on the
 * pill fill and sliding-door translate3d() on inverted text to prevent repaints
 * and preserve multiline wrapping and contrast at all scroll positions.
 */
interface HighlightWipeProps {
  children: React.ReactNode;
  variant?: 'coral' | 'obsidian';
  surface?: 'light' | 'dark';
  delay?: number;
  immediate?: boolean;
}

interface LinePillHandle {
  setProgress: (progress: number) => void;
}

function HighlightLinePill({
  index,
  text,
  bgGradient,
  shadowClass,
  initialColor,
  targetColor,
  registerHandle,
}: {
  index: number;
  text: string;
  bgGradient: string;
  shadowClass: string;
  initialColor: string;
  targetColor: string;
  registerHandle: (index: number, handle: LinePillHandle | null) => void;
}) {
  const shadowRef = useRef<HTMLSpanElement>(null);
  const bgRef = useRef<HTMLSpanElement>(null);
  const doorRef = useRef<HTMLSpanElement>(null);
  const innerRef = useRef<HTMLSpanElement>(null);
  const lastProgressRef = useRef<number>(-1);

  useIsomorphicLayoutEffect(() => {
    const apply = (raw: number, force = false) => {
      const p = clamp01(raw);
      if (!force && Math.abs(p - lastProgressRef.current) < 0.0005) return;
      lastProgressRef.current = p;

      const visible = p > 0.004;
      const scrubbing = visible && p < 0.996;
      const wc = scrubbing ? 'transform' : 'auto';
      const bg = bgRef.current;
      const shadow = shadowRef.current;
      const door = doorRef.current;
      const inner = innerRef.current;

      if (bg) {
        bg.style.willChange = wc;
        bg.style.transform = `scaleX(${p})`;
        bg.style.opacity = visible ? '1' : '0';
      }
      if (shadow) {
        shadow.style.opacity = String(p);
      }
      if (door && inner) {
        const offsetPct = (1 - p) * 100;
        door.style.willChange = wc;
        inner.style.willChange = wc;
        door.style.transform = `translate3d(${-offsetPct}%, 0, 0)`;
        door.style.opacity = visible ? '1' : '0';
        inner.style.transform = `translate3d(${offsetPct}%, 0, 0)`;
      }
    };

    apply(0, true);
    registerHandle(index, { setProgress: (p) => apply(p, false) });
    return () => registerHandle(index, null);
  }, [index, registerHandle]);

  return (
    <span className="relative inline-block align-baseline -my-1.5 rounded-lg sm:rounded-xl [contain:layout_style]">
      {/* Ambient glow shadow faded strictly via opacity */}
      <span
        ref={shadowRef}
        aria-hidden="true"
        style={{ opacity: 0 }}
        className={`pointer-events-none absolute inset-0 rounded-lg sm:rounded-xl ${shadowClass}`}
      />

      {/* Rounded pill clip container sizing natively from static base text */}
      <span className="relative block overflow-hidden rounded-lg sm:rounded-xl px-2 sm:px-3 py-0.5">
        {/* Layer 1: Base text in unfilled contrast color */}
        <span
          className="relative z-0 block whitespace-nowrap"
          style={{ color: initialColor }}
        >
          {text}
        </span>

        {/* Layer 2: GPU-composited background fill via scaleX */}
        <span
          ref={bgRef}
          aria-hidden="true"
          style={{
            transform: 'scaleX(0)',
            opacity: 0,
          }}
          className={`pointer-events-none absolute inset-0 z-10 origin-left ${bgGradient}`}
        />

        {/* Layer 3: Synchronized inverted-color text overlay via compositor sliding door */}
        <span
          ref={doorRef}
          aria-hidden="true"
          style={{
            transform: 'translate3d(-100%, 0, 0)',
            opacity: 0,
          }}
          className="pointer-events-none select-none absolute inset-0 z-20 overflow-hidden"
        >
          <span
            ref={innerRef}
            data-text={text}
            style={{
              color: targetColor,
              transform: 'translate3d(100%, 0, 0)',
            }}
            className="block whitespace-nowrap px-2 sm:px-3 py-0.5 before:content-[attr(data-text)]"
          />
        </span>
      </span>
    </span>
  );
}

export function HighlightWipe({
  children,
  variant = 'coral',
  surface = 'light',
  delay = 0.18,
  immediate = false,
}: HighlightWipeProps) {
  const reduced = useHydrationSafeReducedMotion();
  const rootRef = useRef<HTMLSpanElement>(null);
  const probeRef = useRef<HTMLSpanElement>(null);
  const visibleRef = useRef<boolean>(false);
  const lineHandlesRef = useRef<Array<LinePillHandle | null>>([]);
  const lastProgressRef = useRef<number>(0);
  const mountTimeRef = useRef<number | null>(null);
  const immediateDoneRef = useRef<boolean>(false);

  const rawText = typeof children === 'string' ? children.trim() : null;
  const words = useMemo(() => (rawText ? rawText.split(/\s+/) : null), [rawText]);

  const [lines, setLines] = useState<string[] | null>(null);
  const [measureNonce, setMeasureNonce] = useState(0);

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

  const shadowClass = isObsidian
    ? 'shadow-[0_14px_30px_-12px_rgba(9,9,9,0.5)]'
    : 'shadow-[0_12px_32px_-10px_rgba(255,142,163,0.45)]';

  // Apply overall [0, 1] progress sequentially across wrapped lines
  const applySequentialProgress = useMemo(() => {
    return (overallProgress: number) => {
      const clamped = clamp01(overallProgress);
      lastProgressRef.current = clamped;
      const handles = lineHandlesRef.current;
      const count = handles.length;
      if (count === 0) return;
      for (let i = 0; i < count; i++) {
        const lineProgress = clamp01((clamped - i / count) * count);
        handles[i]?.setProgress(lineProgress);
      }
    };
  }, []);

  const registerLineHandle = useCallback(
    (index: number, handle: LinePillHandle | null) => {
      lineHandlesRef.current[index] = handle;
    },
    []
  );

  // Sync restored progress after line pills mount/remount on resize
  useIsomorphicLayoutEffect(() => {
    if (lines === null) return;
    applySequentialProgress(lastProgressRef.current);
  }, [lines, applySequentialProgress]);

  // Measure word positions once on mount, font load, or horizontal resize to group wrapped lines
  useIsomorphicLayoutEffect(() => {
    if (reduced || !words || words.length === 0) return;

    let rafId: number | null = null;
    const probe = probeRef.current;
    if (probe && lines === null && rawText) {
      const textNode = probe.firstChild;
      if (textNode && textNode.nodeType === Node.TEXT_NODE && typeof document !== 'undefined') {
        const range = document.createRange();
        const grouped: string[][] = [];
        let currentTop: number | null = null;
        const wordRegex = /\S+/g;
        let match: RegExpExecArray | null;
        while ((match = wordRegex.exec(rawText)) !== null) {
          range.setStart(textNode, match.index);
          range.setEnd(textNode, match.index + match[0].length);
          const rect = range.getClientRects()[0] ?? range.getBoundingClientRect();
          const top = rect.top;
          if (currentTop === null || Math.abs(top - currentTop) > 8) {
            grouped.push([match[0]]);
            currentTop = top;
          } else {
            grouped[grouped.length - 1].push(match[0]);
          }
        }
        if (grouped.length > 0) {
          const nextLines = grouped.map((g) => g.join(' '));
          lineHandlesRef.current = new Array(nextLines.length).fill(null);
          setLines(nextLines);
        }
      }
    }

    const root = rootRef.current;
    const observeTarget = root?.closest('h1, h2, h3, p, div') ?? root;
    let lastWidth = observeTarget ? Math.round(observeTarget.getBoundingClientRect().width) : 0;

    let ro: ResizeObserver | null = null;
    if (observeTarget && typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver((entries) => {
        const nextWidth = Math.round(entries[0]?.contentRect.width ?? 0);
        if (Math.abs(nextWidth - lastWidth) >= 2) {
          lastWidth = nextWidth;
          if (rafId !== null) window.cancelAnimationFrame(rafId);
          rafId = window.requestAnimationFrame(() => {
            setLines(null);
            setMeasureNonce((n) => n + 1);
          });
        }
      });
      ro.observe(observeTarget);
    }

    return () => {
      ro?.disconnect();
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [reduced, rawText, words, lines, measureNonce]);

  // Re-measure once webfonts resolve if needed (without restarting finished mount sweeps)
  useEffect(() => {
    if (reduced || !words || typeof document === 'undefined' || !document.fonts?.ready) return;
    let cancelled = false;
    if (document.fonts.status === 'loaded') return;
    document.fonts.ready.then(() => {
      if (cancelled) return;
      setLines(null);
      setMeasureNonce((n) => n + 1);
    });
    return () => {
      cancelled = true;
    };
  }, [reduced, words]);

  // Bind scroll progress (when scroll-linked) OR smooth mount sweep (when immediate above-the-fold)
  useEffect(() => {
    if (reduced || lines === null) return;
    const root = rootRef.current;
    if (!root) return;

    if (immediate) {
      if (immediateDoneRef.current) {
        applySequentialProgress(1);
        return;
      }
      if (mountTimeRef.current === null) {
        mountTimeRef.current = performance.now();
      }
      let delayTimer: number | null = null;
      let animRaf: number | null = null;
      const delayMs = Math.max(0, Math.round(delay * 1000));
      const elapsedSinceMount = performance.now() - mountTimeRef.current;
      const remainingDelay = Math.max(0, delayMs - elapsedSinceMount);

      const startSweep = () => {
        const duration = 500;
        const startTime = performance.now();
        const step = (now: number) => {
          const t = clamp01((now - startTime) / duration);
          const eased = 1 - Math.pow(1 - t, 3);
          applySequentialProgress(eased);
          if (t < 1) {
            animRaf = window.requestAnimationFrame(step);
          } else {
            immediateDoneRef.current = true;
          }
        };
        animRaf = window.requestAnimationFrame(step);
      };

      if (remainingDelay === 0) {
        startSweep();
      } else {
        delayTimer = window.setTimeout(startSweep, remainingDelay);
      }

      return () => {
        if (delayTimer !== null) window.clearTimeout(delayTimer);
        if (animRaf !== null) window.cancelAnimationFrame(animRaf);
      };
    }

    const observeTarget = root.closest('h1, h2, h3, p, div') ?? root;
    const initRect = observeTarget.getBoundingClientRect();
    const vh = window.innerHeight || 900;
    visibleRef.current = initRect.top < vh + 220 && initRect.bottom > -220;

    let io: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== 'undefined') {
      io = new IntersectionObserver(
        (entries) => {
          const isIntersecting = Boolean(entries[0]?.isIntersecting);
          visibleRef.current = isIntersecting;
          if (isIntersecting) {
            scheduleHighlightFlush();
          }
        },
        { rootMargin: '220px 0px' }
      );
      io.observe(observeTarget);
    } else {
      visibleRef.current = true;
    }

    const unregister = registerHighlightEntry({
      el: observeTarget as HTMLElement,
      isVisible: () => visibleRef.current,
      applyProgress: applySequentialProgress,
    });

    return () => {
      io?.disconnect();
      unregister();
    };
  }, [reduced, lines, immediate, delay, applySequentialProgress]);

  if (reduced || !words) {
    return (
      <span
        data-highlight-wipe="static"
        style={{ backgroundSize: '100% 100%', color: targetColor }}
        className={`relative box-decoration-clone rounded-lg sm:rounded-xl px-2 sm:px-3 py-0.5 bg-no-repeat bg-left ${bgGradient} ${shadowClass}`}
      >
        {children}
      </span>
    );
  }

  return (
    <span ref={rootRef} data-highlight-wipe="true" className="inline">
      {lines === null ? (
        <span
          ref={probeRef}
          style={{ color: initialColor }}
          className="relative box-decoration-clone rounded-lg sm:rounded-xl px-2 sm:px-3 py-0.5"
        >
          {rawText}
        </span>
      ) : (
        lines.map((lineText, idx) => (
          <React.Fragment key={`${idx}-${lineText}`}>
            <HighlightLinePill
              index={idx}
              text={lineText}
              bgGradient={bgGradient}
              shadowClass={shadowClass}
              initialColor={initialColor}
              targetColor={targetColor}
              registerHandle={registerLineHandle}
            />
            {idx < lines.length - 1 ? ' ' : null}
          </React.Fragment>
        ))
      )}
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

  if (reduced || !immediate) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div
      className={`az-line-rise ${className}`}
      style={delay ? { animationDelay: `${delay}s` } : undefined}
    >
      {children}
    </div>
  );
}

/**
 * Scroll-safe card container preserving full immediate visibility without
 * mid-scroll GPU layer promotion/demotion stalls.
 */
export function ScrollCard({
  children,
  className = '',
}: {
  children: React.ReactNode;
  exitStart?: number;
  exitEnd?: number;
  className?: string;
}) {
  return (
    <div className={className}>
      <div className="h-full">{children}</div>
    </div>
  );
}

export { OffsetCard } from './OffsetCard';
