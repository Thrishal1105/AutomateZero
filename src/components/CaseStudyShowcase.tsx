interface CaseStudyShowcaseProps {
  projectName: string;
  desktopSrc: string;
  desktopWidth?: number;
  desktopHeight?: number;
  mobileSrc: string;
  mobileWidth?: number;
  mobileHeight?: number;
}

function BrowserChrome({ label }: { label: string }) {
  return (
    <div className="relative flex h-9 shrink-0 items-center border-b border-black/[0.08] bg-[#ecece4] px-3.5">
      <div className="flex items-center gap-1.5" aria-hidden="true">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
      </div>
      <span className="mx-auto rounded-md bg-white/75 px-3 py-0.5 text-[11px] font-medium text-[#58584F]">
        {label}
      </span>
      <span className="w-[42px] shrink-0" aria-hidden="true" />
    </div>
  );
}

/**
 * Displays static desktop and mobile website captures side-by-side at their
 * natural top position with no scroll-linked motion, parallax, or nested scrollbars.
 */
export function CaseStudyShowcase({
  projectName,
  desktopSrc,
  desktopWidth = 1280,
  desktopHeight = 860,
  mobileSrc,
  mobileWidth = 585,
  mobileHeight = 1260,
}: CaseStudyShowcaseProps) {
  return (
    <div className="w-full">
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,3.2fr)_minmax(0,1fr)] gap-5 items-stretch">
        {/* Desktop Browser Frame (~76%) */}
        <div className="flex flex-col overflow-hidden rounded-2xl border border-black/[0.1] bg-white shadow-[0_12px_32px_-20px_rgba(9,9,9,0.18)]">
          <BrowserChrome label="Desktop Preview" />
          <div className="relative h-[260px] sm:h-[360px] lg:h-[490px] xl:h-[530px] w-full overflow-hidden bg-[#141414]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={desktopSrc}
              alt={`${projectName} full desktop website preview`}
              width={desktopWidth}
              height={desktopHeight}
              loading="lazy"
              decoding="async"
              className="block w-full h-auto"
            />
          </div>
        </div>

        {/* Mobile Browser Frame (~24%) */}
        <div className="mx-auto w-full max-w-[300px] lg:max-w-none flex flex-col overflow-hidden rounded-2xl border border-black/[0.1] bg-white shadow-[0_12px_32px_-20px_rgba(9,9,9,0.18)]">
          <BrowserChrome label="Mobile Preview" />
          <div className="relative h-[420px] sm:h-[460px] lg:h-[490px] xl:h-[530px] w-full overflow-hidden bg-[#141414]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={mobileSrc}
              alt={`${projectName} full mobile website preview`}
              width={mobileWidth}
              height={mobileHeight}
              loading="lazy"
              decoding="async"
              className="block w-full h-auto"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
