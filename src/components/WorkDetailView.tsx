import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Info,
} from 'lucide-react';
import {
  PORTFOLIO_PROJECTS,
  type PortfolioProject,
} from '@/data/siteContent';
import { ProjectPreviewFrame } from './ProjectPreviewFrame';
import { Button } from './ui/Button';
import { OffsetCard } from './ui/OffsetCard';

export function WorkDetailView({ project }: { project: PortfolioProject }) {
  const otherProjects = PORTFOLIO_PROJECTS.filter((p) => p.slug !== project.slug);

  return (
    <div>
      {/* Obsidian Detail Hero */}
      <section
        data-nav-surface="dark"
        className="relative overflow-hidden bg-[#090909] text-white pt-24 pb-14 sm:pt-28 sm:pb-20"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 inset-x-0 h-[30rem] bg-[radial-gradient(ellipse_60%_55%_at_50%_35%,rgba(255,155,125,0.14),rgba(255,142,163,0.07)_46%,transparent_76%)]"
        />

        <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
          <Link
            href="/work"
            className="inline-flex items-center gap-2 text-sm font-medium text-white/65 hover:text-[#FF957A] transition-colors cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Our Work</span>
          </Link>

          <div className="mt-7 flex flex-wrap items-center gap-2 text-xs text-white/60">
            <span className="font-mono font-medium text-[#FF957A]">
              {project.status}
            </span>
            <span aria-hidden="true">·</span>
            <span>{project.category}</span>
          </div>

          <h1 className="mt-3 max-w-3xl font-display text-[clamp(2rem,3.8vw,3.3rem)] font-bold tracking-tight leading-[1.12] text-white">
            {project.name}
          </h1>

          <p className="mt-4 max-w-2xl text-base sm:text-lg leading-relaxed text-white/70">
            {project.shortDescription}
          </p>

          <div className="mt-10">
            <OffsetCard tone="dark">
              <ProjectPreviewFrame project={project} />
            </OffsetCard>
          </div>

          <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between rounded-2xl border border-white/12 bg-white/[0.04] px-5 py-4 text-xs sm:text-sm text-white/70">
            <div className="flex items-start gap-2.5">
              <Info
                className="mt-0.5 h-4 w-4 shrink-0 text-[#FF957A]"
                aria-hidden="true"
              />
              <span>{project.assetNote}</span>
            </div>

            {project.liveUrl ? (
              <Button
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
                size="sm"
              >
                <span>Visit Live Project</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            ) : (
              <span className="shrink-0 font-mono text-[11px] text-white/65">
                Live link pending
              </span>
            )}
          </div>
        </div>
      </section>

      {/* Case Breakdown on Warm Paper */}
      <section className="bg-[#f4f4ec] py-16 sm:py-24 overflow-x-clip">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
            <aside className="lg:col-span-4">
              <OffsetCard tone="light" innerClassName="p-6 sm:p-7 space-y-5">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#58584F]">
                    Project Status
                  </p>
                  <p className="mt-1 font-display text-base font-semibold text-[#C41E45]">
                    {project.status}
                  </p>
                </div>

                <div className="border-t border-black/10 pt-4">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#58584F]">
                    Category
                  </p>
                  <p className="mt-1 text-sm font-medium text-[#090909]">
                    {project.category}
                  </p>
                </div>

                <div className="border-t border-black/10 pt-4">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#58584F]">
                    Services Delivered
                  </p>
                  <ul className="mt-1.5 space-y-1 text-sm text-[#090909]">
                    {project.servicesDelivered.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                </div>
              </OffsetCard>
            </aside>

            <div className="lg:col-span-8 space-y-8">
              <div>
                <h2 className="font-display text-2xl font-semibold text-[#090909]">
                  Project Overview
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#58584F]">
                  {project.overview}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <OffsetCard tone="light" innerClassName="p-6">
                  <h3 className="font-display text-lg font-semibold text-[#090909]">
                    Requirement
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#58584F]">
                    {project.requirement}
                  </p>
                </OffsetCard>

                <OffsetCard tone="light" innerClassName="p-6">
                  <h3 className="font-display text-lg font-semibold text-[#090909]">
                    Solution Approach
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#58584F]">
                    {project.solution}
                  </p>
                </OffsetCard>
              </div>

              <OffsetCard tone="dark" innerClassName="p-7 sm:p-8">
                <h3 className="font-display text-xl font-semibold text-white">
                  Key Focus Areas
                </h3>
                <ul className="mt-5 space-y-3.5 text-sm sm:text-[15px] text-white/85">
                  {project.documentedFeatures.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#FF957A]/35 bg-[#FF957A]/12 text-[#FF957A]">
                        <Check className="h-3 w-3" aria-hidden="true" />
                      </span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </OffsetCard>
            </div>
          </div>

          {otherProjects.length > 0 && (
            <div className="mt-16 pt-12 border-t border-black/10">
              <h2 className="font-display text-xl font-semibold text-[#090909]">
                More From Our Work
              </h2>
              <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-2">
                {otherProjects.map((other) => (
                  <Link
                    key={other.slug}
                    href={`/work/${other.slug}`}
                    className="group flex items-center justify-between gap-4 rounded-2xl border border-black/12 bg-white p-5 text-left hover:border-[#C41E45]/45 transition-colors cursor-pointer"
                  >
                    <div>
                      <p className="font-mono text-xs text-[#C41E45]">
                        {other.status} · {other.category}
                      </p>
                      <p className="mt-1 font-display text-lg font-semibold text-[#090909]">
                        {other.name}
                      </p>
                    </div>
                    <ArrowRight
                      className="h-4 w-4 shrink-0 text-[#58584F] group-hover:text-[#090909]"
                      aria-hidden="true"
                    />
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Coral Closing CTA */}
      <section
        data-nav-surface="coral"
        className="bg-gradient-to-br from-[#FFA88C] via-[#FF8EA3] to-[#FFA6B8] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#090909]">
              Have a Similar Idea? Let&apos;s Discuss It.
            </h2>
            <p className="mt-2.5 text-base text-[#090909]/75">
              Share your requirements and we&apos;ll help plan a practical digital solution.
            </p>
          </div>
          <Button
            to="/"
            hash="contact"
            preselectService="web-development"
            variant="dark"
            size="lg"
            className="self-start md:self-auto"
          >
            <span>Start a Conversation</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>
      </section>
    </div>
  );
}
