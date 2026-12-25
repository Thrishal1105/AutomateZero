import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_PROJECTS } from '@/data/siteContent';

const PROJECT_LABELS: Record<string, string> = {
  'chithrika-digital-studio': '01 / PHOTOGRAPHY',
  vastraa: '02 / FASHION',
};

export function WorkArchiveView() {
  const projects = PORTFOLIO_PROJECTS.filter(
    (project) => project.status === 'Live Project'
  );

  return (
    <div className="bg-[#F4F4EC] text-[#090909] pt-28 pb-16 sm:pt-36 sm:pb-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Page Intro */}
        <header className="pb-12 sm:pb-16 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-xl">
            <p className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#090909]">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-[#FF957A]"
              />
              <span>Selected Work</span>
            </p>
            <h1 className="mt-4 font-display text-[clamp(2.5rem,5.2vw,4.25rem)] font-bold tracking-[-0.03em] leading-[1.03] text-[#090909]">
              Work that speaks
              <br className="hidden sm:block" /> for itself.
            </h1>
          </div>

          <p className="max-w-sm text-base sm:text-[17px] leading-relaxed text-[#58584F]">
            Websites designed for real businesses.
            <br />
            Explore the projects behind our work.
          </p>
        </header>

        {/* Alternating Editorial Project Showcase */}
        <section aria-label="Selected projects">
          {projects.map((project, idx) => {
            const isReversed = idx % 2 === 1;
            const label =
              PROJECT_LABELS[project.slug] ??
              `${String(idx + 1).padStart(2, '0')} / ${project.category.toUpperCase()}`;
            const metaLine = (
              project.homeTags ??
              project.highlightFeatures?.slice(0, 2) ??
              [project.category]
            ).join(' · ');

            return (
              <article
                key={project.slug}
                className="border-t border-black/[0.1] py-12 sm:py-16 lg:py-20"
              >
                <div
                  className={`grid grid-cols-1 gap-8 lg:gap-12 items-center ${
                    isReversed
                      ? 'lg:grid-cols-[minmax(0,1fr)_minmax(0,1.86fr)]'
                      : 'lg:grid-cols-[minmax(0,1.86fr)_minmax(0,1fr)]'
                  }`}
                >
                  {/* Large Static Desktop Screenshot — always first on mobile/tablet */}
                  <div className={isReversed ? 'lg:order-2' : 'lg:order-1'}>
                    <Link
                      href={`/work/${project.slug}`}
                      aria-label={`View ${project.name} project`}
                      className="group relative block aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#141414] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C41E45]"
                    >
                      {project.screenshotSrc && (
                        <Image
                          src={project.screenshotSrc}
                          alt={`${project.name} desktop website screenshot`}
                          fill
                          sizes="(max-width: 1024px) 100vw, 62vw"
                          priority={idx === 0}
                          loading={idx === 0 ? 'eager' : 'lazy'}
                          className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.015]"
                        />
                      )}
                    </Link>
                  </div>

                  {/* Editorial Project Details */}
                  <div
                    className={`flex flex-col justify-center ${
                      isReversed ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <p className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#58584F]">
                      {label}
                    </p>
                    <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-bold tracking-tight leading-[1.08] text-[#090909]">
                      {project.name}
                    </h2>
                    <p className="mt-3 text-sm sm:text-[15px] text-[#58584F]">
                      {metaLine}
                    </p>

                    <div className="mt-7 border-t border-black/[0.1] pt-5">
                      <Link
                        href={`/work/${project.slug}`}
                        className="group inline-flex w-full items-center justify-between gap-4 rounded-sm text-sm sm:text-[15px] font-semibold text-[#090909] transition-colors hover:text-[#C41E45] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C41E45]"
                      >
                        <span>View project</span>
                        <span
                          aria-hidden="true"
                          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#FF957A] text-[#090909] transition-colors duration-200 group-hover:bg-[#ffa790]"
                        >
                          <ArrowUpRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </span>
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </section>

        {/* Contact CTA */}
        <section
          aria-labelledby="work-cta-heading"
          className="border-t border-black/[0.1] pt-12 sm:pt-16 flex flex-col sm:flex-row sm:items-center justify-between gap-6"
        >
          <div>
            <h2
              id="work-cta-heading"
              className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#090909]"
            >
              Let&apos;s discuss your project.
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#58584F]">
              Tell us what you&apos;d like to build.
            </p>
          </div>

          <Link
            href="/#contact"
            className="group inline-flex self-start sm:self-auto shrink-0 items-center justify-center gap-2 rounded-full bg-[#FF957A] px-6 py-3 text-sm font-semibold text-[#090909] transition-colors duration-200 hover:bg-[#ffa790] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C41E45]"
          >
            <span>Get in touch</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </section>
      </div>
    </div>
  );
}
