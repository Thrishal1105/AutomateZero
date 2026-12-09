'use client';

import { useEffect, useId, useRef, useSyncExternalStore } from 'react';
import {
  Clapperboard,
  Globe,
  Mail,
  SearchCode,
  Sparkles,
  type LucideIcon,
} from 'lucide-react';

export type CapabilityIconEntry =
  | {
    id: string;
    label: string;
    kind: 'brand';
    src: string;
    /** Add subtle circular rim so dark marks remain distinct on obsidian #090909 */
    ringOnDark?: boolean;
  }
  | {
    id: string;
    label: string;
    kind: 'lucide';
    icon: LucideIcon;
  };

/**
 * Ordered list of capability & platform icons displayed in the marquee.
 * Add, remove, or reorder entries here without modifying marquee layout logic.
 */
export const CAPABILITY_ICONS: CapabilityIconEntry[] = [
  { id: 'website', label: 'Website', kind: 'lucide', icon: Globe },
  {
    id: 'nextjs',
    label: 'Next.js',
    kind: 'brand',
    src: '/assets/marquee/nextjs.svg',
    ringOnDark: true,
  },
  { id: 'technical-seo', label: 'Technical SEO', kind: 'lucide', icon: SearchCode },
  {
    id: 'google-business-profile',
    label: 'Google Business Profile',
    kind: 'brand',
    src: '/assets/marquee/google-business-profile.svg',
  },
  {
    id: 'google-ads',
    label: 'Google Ads',
    kind: 'brand',
    src: '/assets/marquee/google-ads.svg',
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    kind: 'brand',
    src: '/assets/marquee/whatsapp.svg',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    kind: 'brand',
    src: '/assets/marquee/instagram.svg',
  },
  {
    id: 'google-analytics',
    label: 'Google Analytics',
    kind: 'brand',
    src: '/assets/marquee/google-analytics.svg',
  },
  { id: 'email', label: 'Email', kind: 'lucide', icon: Mail },
  {
    id: 'google-search-console',
    label: 'Google Search Console',
    kind: 'brand',
    src: '/assets/marquee/google-search-console.svg',
  },
  {
    id: 'meta-ads',
    label: 'Meta Ads',
    kind: 'brand',
    src: '/assets/marquee/meta-ads.svg',
  },
  { id: 'ai-solutions', label: 'AI Solutions', kind: 'lucide', icon: Sparkles },
  {
    id: 'chatgpt',
    label: 'ChatGPT',
    kind: 'brand',
    src: '/assets/marquee/chatgpt.svg',
  },
  { id: 'video-editing', label: 'Video Editing', kind: 'lucide', icon: Clapperboard },
  {
    id: 'gemini',
    label: 'Gemini',
    kind: 'brand',
    src: '/assets/marquee/gemini.svg',
  },
  {
    id: 'notion',
    label: 'Notion',
    kind: 'brand',
    src: '/assets/marquee/notion.svg',
  },
  {
    id: 'anthropic',
    label: 'Anthropic',
    kind: 'brand',
    src: '/assets/marquee/anthropic.svg',
  },
  {
    id: 'telegram',
    label: 'Telegram',
    kind: 'brand',
    src: '/assets/marquee/telegram.svg',
  },
];

const REDUCED_QUERY = '(prefers-reduced-motion: reduce)';

function subscribeReducedMotion(cb: () => void) {
  if (typeof window === 'undefined' || !window.matchMedia) return () => { };
  const mq = window.matchMedia(REDUCED_QUERY);
  mq.addEventListener('change', cb);
  return () => mq.removeEventListener('change', cb);
}

function getReducedMotionClient() {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia(REDUCED_QUERY).matches;
}

function CapabilityIconGraphic({ item }: { item: CapabilityIconEntry }) {
  if (item.kind === 'brand') {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={item.src}
        alt=""
        aria-hidden="true"
        width={40}
        height={40}
        decoding="async"
        draggable={false}
        className={`h-[30px] w-[30px] sm:h-10 sm:w-10 object-contain select-none ${item.ringOnDark ? 'rounded-full ring-1 ring-white/25' : ''
          }`}
      />
    );
  }

  const IconComponent = item.icon;
  return (
    <IconComponent
      aria-hidden="true"
      strokeWidth={1.75}
      className="h-[28px] w-[28px] sm:h-9 sm:w-9 text-white/80 transition-colors duration-200 group-hover/item:text-white group-focus-within/item:text-white"
    />
  );
}

function MarqueeTile({
  item,
  hidden = false,
  idPrefix,
}: {
  item: CapabilityIconEntry;
  hidden?: boolean;
  idPrefix: string;
}) {
  const tooltipId = `${idPrefix}-tip-${item.id}`;

  const visualContent = (
    <>
      <span className="flex h-11 w-11 sm:h-14 sm:w-14 items-center justify-center rounded-xl transition-transform duration-200 ease-out group-hover/item:scale-110 group-focus-within/item:scale-110">
        <CapabilityIconGraphic item={item} />
      </span>
      <span
        id={hidden ? undefined : tooltipId}
        role={hidden ? undefined : 'tooltip'}
        aria-hidden={hidden || undefined}
        className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md border border-white/15 bg-[#16161a] px-2.5 py-1 text-[11px] font-medium leading-none text-white opacity-0 transition-opacity duration-150 group-hover/item:opacity-100 group-focus-within/item:opacity-100 z-30"
      >
        {item.label}
      </span>
    </>
  );

  if (hidden) {
    return (
      <div className="group/item relative flex shrink-0 items-center justify-center">
        <span className="inline-flex items-center justify-center">{visualContent}</span>
      </div>
    );
  }

  return (
    <li className="group/item relative flex shrink-0 items-center justify-center">
      <button
        type="button"
        aria-label={item.label}
        aria-describedby={tooltipId}
        className="inline-flex items-center justify-center rounded-xl cursor-default focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF957A]"
      >
        {visualContent}
      </button>
    </li>
  );
}

function MarqueeRow({
  hidden = false,
  idPrefix,
}: {
  hidden?: boolean;
  idPrefix: string;
}) {
  if (hidden) {
    return (
      <div
        aria-hidden="true"
        className="flex shrink-0 items-center gap-8 sm:gap-12 lg:gap-14 pr-8 sm:pr-12 lg:pr-14"
      >
        {CAPABILITY_ICONS.map((item) => (
          <MarqueeTile key={`dup-${item.id}`} item={item} hidden idPrefix={idPrefix} />
        ))}
      </div>
    );
  }

  return (
    <ul
      aria-label="Core tools, platforms, and capabilities"
      className="flex shrink-0 items-center gap-8 sm:gap-12 lg:gap-14 pr-8 sm:pr-12 lg:pr-14 list-none m-0 p-0"
    >
      {CAPABILITY_ICONS.map((item) => (
        <MarqueeTile key={item.id} item={item} idPrefix={idPrefix} />
      ))}
    </ul>
  );
}

export function CapabilityMarquee() {
  const idPrefix = useId();
  const hydrated = useSyncExternalStore(
    () => () => { },
    () => true,
    () => false
  );
  const osReduced = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionClient,
    () => false
  );
  const reduced = hydrated && osReduced;

  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  // Suspend off-screen CSS marquee processing outside the viewport
  useEffect(() => {
    if (reduced) return;
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track || typeof IntersectionObserver === 'undefined') return;

    const initRect = section.getBoundingClientRect();
    const vh = window.innerHeight || 900;
    const initVisible = initRect.top < vh + 120 && initRect.bottom > -120;
    track.classList.toggle('az-paused', !initVisible);

    const io = new IntersectionObserver(
      (entries) => {
        track.classList.toggle('az-paused', !entries[0]?.isIntersecting);
      },
      { rootMargin: '120px 0px' }
    );
    io.observe(section);
    return () => io.disconnect();
  }, [reduced]);

  return (
    <section
      ref={sectionRef}
      data-nav-surface="dark"
      aria-label="Digital capabilities and platforms"
      className="relative overflow-x-clip bg-[#090909] border-t border-b border-white/[0.08] py-8 sm:py-10"
    >
      {reduced ? (
        <ul
          aria-label="Core tools, platforms, and capabilities"
          className="relative mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-6 sm:gap-9 px-5 sm:px-8 list-none m-0 py-1"
        >
          {CAPABILITY_ICONS.map((item) => (
            <MarqueeTile key={`static-${item.id}`} item={item} idPrefix={idPrefix} />
          ))}
        </ul>
      ) : (
        <>
          {/* Subtle obsidian edge fades */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 sm:w-32 bg-gradient-to-r from-[#090909] to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 sm:w-32 bg-gradient-to-l from-[#090909] to-transparent"
          />

          <div className="az-marquee-group flex overflow-x-clip overflow-y-visible select-none">
            <div
              ref={trackRef}
              className="az-marquee-track flex shrink-0 items-center"
            >
              <MarqueeRow idPrefix={idPrefix} />
              <MarqueeRow hidden idPrefix={idPrefix} />
            </div>
          </div>
        </>
      )}
    </section>
  );
}
