'use client';

import { useState } from 'react';
import { Monitor, Smartphone, Camera, Gem } from 'lucide-react';
import type { PortfolioProject } from '@/data/siteContent';
import { CloudinaryImage } from './ui/CloudinaryImage';

interface ProjectPreviewFrameProps {
  project: PortfolioProject;
  interactive?: boolean;
  compact?: boolean;
  showFooterCaption?: boolean;
  aspectClassName?: string;
  sizes?: string;
}

export function ProjectPreviewFrame({
  project,
  interactive = true,
  compact = false,
  showFooterCaption = true,
  aspectClassName = 'aspect-[16/10]',
  sizes = '(max-width: 1024px) 100vw, 58vw',
}: ProjectPreviewFrameProps) {
  const [viewport, setViewport] = useState<'desktop' | 'mobile'>('desktop');
  const [studioTab, setStudioTab] = useState<'Weddings' | 'Portraits' | 'Events'>('Weddings');
  const [jewelleryTab, setJewelleryTab] = useState<'Necklaces' | 'Bridal' | 'Earrings'>('Necklaces');
  const [imgFailed, setImgFailed] = useState(false);
  const [mobileImgFailed, setMobileImgFailed] = useState(false);

  const showRealDesktop = Boolean(project.screenshotSrc) && !imgFailed;
  const hasRealMobile = Boolean(project.mobileScreenshotSrc) && !mobileImgFailed;
  const showToggle = interactive && (!showRealDesktop || hasRealMobile);

  return (
    <div className="flex h-full flex-col overflow-hidden bg-[#141414] text-white">
      {/* Top browser bar */}
      <div className="flex items-center justify-between gap-3 border-b border-white/[0.08] bg-[#0d0d0d] px-4 py-2.5">
        <div className="flex items-center gap-2 min-w-0">
          <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          </div>
          <span className="truncate font-mono text-[11px] text-white/75">
            {showRealDesktop
              ? `Website Preview · ${project.status}`
              : `Interactive Preview · ${project.status}`}
          </span>
        </div>

        {showToggle && (
          <div
            className="inline-flex items-center rounded-full border border-white/12 bg-[#141414] p-0.5 shrink-0"
            role="group"
            aria-label="Preview viewport size"
          >
            <button
              type="button"
              onClick={() => setViewport('desktop')}
              aria-pressed={viewport === 'desktop'}
              title="Desktop preview"
              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                viewport === 'desktop'
                  ? 'bg-gradient-to-r from-[#FF9B7D] to-[#FF879B] text-[#090909]'
                  : 'text-white/70 hover:text-white'
              }`}
            >
              <Monitor className="h-3 w-3" aria-hidden="true" />
              {!compact && <span>Desktop</span>}
            </button>
            <button
              type="button"
              onClick={() => setViewport('mobile')}
              aria-pressed={viewport === 'mobile'}
              title="Mobile preview"
              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                viewport === 'mobile'
                  ? 'bg-gradient-to-r from-[#FF9B7D] to-[#FF879B] text-[#090909]'
                  : 'text-white/70 hover:text-white'
              }`}
            >
              <Smartphone className="h-3 w-3" aria-hidden="true" />
              {!compact && <span>Mobile</span>}
            </button>
          </div>
        )}
      </div>

      {/* Preview stage */}
      <div
        className={`relative flex flex-1 items-center justify-center bg-[#111111] ${
          compact ? 'p-3 sm:p-4' : 'p-4 sm:p-6 min-h-[340px]'
        }`}
      >
        {showRealDesktop && project.screenshotSrc ? (
          <div
            className={`relative w-full overflow-hidden rounded-xl border border-white/10 bg-[#090909] ${aspectClassName}`}
          >
            {viewport === 'mobile' && hasRealMobile && project.mobileScreenshotSrc ? (
              <div className="flex h-full w-full items-center justify-center bg-[#090909] p-2 sm:p-3">
                <div className="relative h-full aspect-[9/16] max-w-full overflow-hidden rounded-xl border border-white/20 bg-[#0d0d0d] shadow-2xl">
                  <CloudinaryImage
                    src={project.mobileScreenshotSrc}
                    alt={`${project.name} mobile website preview`}
                    fill
                    sizes="(max-width: 768px) 60vw, 240px"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    onError={() => setMobileImgFailed(true)}
                    className="object-contain object-top"
                  />
                </div>
              </div>
            ) : (
              <CloudinaryImage
                src={project.screenshotSrc}
                alt={`${project.name} desktop website preview`}
                fill
                sizes={sizes}
                referrerPolicy="no-referrer"
                loading="lazy"
                onError={() => setImgFailed(true)}
                className="object-cover object-top"
              />
            )}
          </div>
        ) : (
          <div
            className={`w-full transition-[max-width] duration-200 rounded-xl border border-white/10 bg-[#090909] overflow-hidden shadow-xl ${
              viewport === 'mobile' ? 'max-w-[265px] mx-auto' : 'max-w-full'
            }`}
          >
            {project.previewVariant === 'photo-studio' ? (
              <div className="p-4 sm:p-5 space-y-4">
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <div className="flex items-center gap-2 min-w-0">
                    <Camera className="h-4 w-4 text-[#FF957A] shrink-0" aria-hidden="true" />
                    <span className="font-display text-xs font-semibold text-white truncate">
                      Sri Laxmi Photo Studio
                    </span>
                  </div>
                  {viewport === 'desktop' && (
                    <span className="hidden sm:inline font-mono text-[10px] text-white/65 shrink-0">
                      Services · Gallery · Enquiry
                    </span>
                  )}
                </div>

                <div>
                  <p className="font-display text-xs sm:text-sm font-semibold text-white">
                    Capturing Moments With Clarity and Craft
                  </p>
                  <p className="mt-1 text-[11px] leading-relaxed text-white/60">
                    Explore photography services, curated creative work, and direct customer enquiries.
                  </p>
                </div>

                <div
                  role="group"
                  aria-label="Studio gallery categories"
                  className="flex flex-wrap items-center gap-1.5 border-b border-white/[0.08] pb-2.5"
                >
                  {(['Weddings', 'Portraits', 'Events'] as const).map((tab) => (
                    <button
                      key={tab}
                      type="button"
                      aria-pressed={studioTab === tab}
                      onClick={(e) => {
                        e.stopPropagation();
                        setStudioTab(tab);
                      }}
                      className={`rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                        studioTab === tab
                          ? 'bg-gradient-to-r from-[#FF9B7D] to-[#FF879B] text-[#090909]'
                          : 'text-white/70 hover:text-white'
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>

                <div
                  className={`grid gap-2.5 ${
                    viewport === 'mobile' ? 'grid-cols-2' : 'grid-cols-2 sm:grid-cols-3'
                  }`}
                >
                  {[
                    `${studioTab} 01`,
                    `${studioTab} 02`,
                    ...(viewport === 'desktop' ? [`${studioTab} 03`] : []),
                  ].map((label, idx) => (
                    <div
                      key={label}
                      className="rounded-lg border border-white/10 bg-gradient-to-br from-[#1b1b1e] via-[#141416] to-[#0c0c0e] p-3 flex flex-col justify-between aspect-[4/3]"
                    >
                      <span className="font-mono text-[10px] text-[#FF957A] tabular-nums">
                        0{idx + 1}
                      </span>
                      <span className="text-[11px] font-medium text-white/85">
                        {label}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between rounded-lg border border-white/10 bg-[#141414] px-3 py-2 text-[11px]">
                  <span className="text-white/60">Photography Enquiries</span>
                  <span className="font-semibold text-[#FF957A]">Enquire</span>
                </div>
              </div>
            ) : (
              <div className="p-4 sm:p-5 space-y-4">
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <div className="flex items-center gap-2 min-w-0">
                    <Gem className="h-4 w-4 text-[#E6C28B] shrink-0" aria-hidden="true" />
                    <span className="font-display text-xs font-semibold text-white truncate">
                      Jewellery Collection Concept
                    </span>
                  </div>
                  {viewport === 'desktop' && (
                    <span className="hidden sm:inline font-mono text-[10px] text-white/65 shrink-0">
                      Collections · Categories · Enquiry
                    </span>
                  )}
                </div>

                <div>
                  <p className="font-display text-xs sm:text-sm font-semibold text-white">
                    Curated Jewellery Showcase Experience
                  </p>
                  <p className="mt-1 text-[11px] leading-relaxed text-white/60">
                    Organized category browsing designed to present fine collections cleanly.
                  </p>
                </div>

                <div
                  role="group"
                  aria-label="Jewellery collection categories"
                  className="flex flex-wrap items-center gap-1.5 border-b border-white/[0.08] pb-2.5"
                >
                  {(['Necklaces', 'Bridal', 'Earrings'] as const).map((tab) => (
                    <button
                      key={tab}
                      type="button"
                      aria-pressed={jewelleryTab === tab}
                      onClick={(e) => {
                        e.stopPropagation();
                        setJewelleryTab(tab);
                      }}
                      className={`rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                        jewelleryTab === tab
                          ? 'bg-[#E6C28B] text-[#090909]'
                          : 'text-white/70 hover:text-white'
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>

                <div
                  className={`grid gap-2.5 ${
                    viewport === 'mobile' ? 'grid-cols-2' : 'grid-cols-2 sm:grid-cols-3'
                  }`}
                >
                  {[
                    `${jewelleryTab} A`,
                    `${jewelleryTab} B`,
                    ...(viewport === 'desktop' ? [`${jewelleryTab} C`] : []),
                  ].map((label) => (
                    <div
                      key={label}
                      className="rounded-lg border border-white/10 bg-gradient-to-b from-[#1a1917] to-[#0f0f10] p-3 flex flex-col justify-between aspect-[4/3]"
                    >
                      <span className="h-4 w-4 rounded-full border border-[#E6C28B]/50 bg-[#E6C28B]/15" />
                      <div>
                        <p className="text-[11px] font-medium text-white truncate">
                          {label}
                        </p>
                        <p className="text-[10px] text-white/65">Collection</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between rounded-lg border border-white/10 bg-[#141414] px-3 py-2 text-[11px]">
                  <span className="text-white/60">Collection Enquiries</span>
                  <span className="font-semibold text-[#E6C28B]">Concept Preview</span>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Caption strip */}
      {showFooterCaption && (
        <div className="border-t border-white/[0.08] bg-[#0d0d0d] px-4 py-2 font-mono text-[10px] text-white/65">
          {showRealDesktop
            ? `Live website preview · ${viewport === 'desktop' ? 'Desktop' : 'Mobile'}`
            : `Concept layout preview (${project.status}) — ready for live screenshots`}
        </div>
      )}
    </div>
  );
}
