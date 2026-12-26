import { Suspense } from 'react';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { PORTFOLIO_PROJECTS, WHY_AUTOMATEZERO } from '@/data/siteContent';
import { HeroSection } from './HeroSection';
import { AboutSection } from './AboutSection';
import { OffsetCard } from './ui/OffsetCard';
import {
  HighlightWipe,
  Reveal,
  ScrollCard,
  SectionBadge,
} from './ui/ScrollMotion';

const CapabilityMarquee = dynamic(() =>
  import('./CapabilityMarquee').then((mod) => mod.CapabilityMarquee)
);
const ServicesSection = dynamic(() =>
  import('./ServicesSection').then((mod) => mod.ServicesSection)
);
const FaqSection = dynamic(() =>
  import('./FaqSection').then((mod) => mod.FaqSection)
);
const ContactFormSection = dynamic(() =>
  import('./ContactFormSection').then((mod) => mod.ContactFormSection)
);

export function HomeView() {
  const featuredProjects = PORTFOLIO_PROJECTS.slice(0, 3);

  return (
    <div>
      {/* A. Centered Orbital Obsidian Hero with Desktop Floating Cards & Scroll Zoom-Out */}
      <HeroSection />

      {/* Scroll-reactive Capability Marquee */}
      <Suspense fallback={null}>
        <CapabilityMarquee />
      </Suspense>

      {/* B. Services Overview — Single-Page Services Section */}
      <Suspense fallback={null}>
        <ServicesSection />
      </Suspense>

      {/* D. Featured Projects / Portfolio Preview */}
      <section
        id="work"
        aria-labelledby="work-heading"
        className="bg-[#f4f4ec] py-20 sm:py-28 border-t border-black/[0.08] overflow-x-clip"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-5">
            <div className="max-w-2xl">
              <SectionBadge tone="on-paper">
                Selected Work
              </SectionBadge>
              <h2
                id="work-heading"
                className="mt-6 font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight leading-[1.1] text-[#090909]"
              >
                Ideas Turned Into{' '}
                <HighlightWipe variant="coral" surface="light">
                  Digital Experiences.
                </HighlightWipe>
              </h2>
            </div>

            <Link
              href="/work"
              className="group inline-flex items-center gap-3 self-start sm:self-end shrink-0 text-sm sm:text-[15px] font-semibold text-[#090909] hover:text-[#C41E45] transition-colors rounded-sm"
            >
              <span>View all projects</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </Reveal>

          <div className="mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7 items-stretch">
            {featuredProjects.map((project, idx) => {
              const tags = project.homeTags ?? project.highlightFeatures?.slice(0, 2) ?? [];
              return (
                <ScrollCard
                  key={project.slug}
                  exitStart={0.76 + idx * 0.01}
                  exitEnd={0.98}
                  className="h-full"
                >
                  <Link
                    href={`/work/${project.slug}`}
                    aria-label={`View ${project.name} project details`}
                    className="group flex h-full flex-col overflow-hidden rounded-2xl sm:rounded-3xl bg-[#141414] border border-white/[0.06] text-white transition-colors duration-200 hover:border-[#FF957A]/35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C41E45]"
                  >
                    <div className="relative w-full aspect-[16/10] overflow-hidden bg-[#0d0d0d]">
                      {project.screenshotSrc && (
                        <Image
                          src={project.screenshotSrc}
                          alt={`${project.name} desktop website screenshot`}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          loading="lazy"
                          className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                        />
                      )}
                    </div>

                    <div className="flex flex-1 items-end justify-between gap-4 p-5 sm:p-6">
                      <div className="min-w-0">
                        <h3 className="font-display text-xl sm:text-2xl font-semibold tracking-tight leading-snug text-white">
                          {project.name}
                        </h3>
                        <p className="mt-1 text-sm text-white/60">
                          {project.category}
                        </p>
                        {tags.length > 0 && (
                          <div className="mt-4 flex flex-wrap items-center gap-2">
                            {tags.map((tag) => (
                              <span
                                key={tag}
                                className="inline-flex items-center rounded-md border border-white/[0.06] bg-white/[0.08] px-2.5 py-1 text-xs font-medium text-white/80"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>

                      <span
                        aria-hidden="true"
                        className="inline-flex h-11 w-11 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-xl bg-[#FF957A] text-[#090909] transition-colors duration-200 group-hover:bg-[#ffa790]"
                      >
                        <ArrowRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </Link>
                </ScrollCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why AutomateZero Section */}
      <section className="bg-[#f4f4ec] py-20 sm:py-28 border-t border-black/[0.08] overflow-x-clip">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal className="max-w-3xl">
            <SectionBadge tone="on-paper">
              Why AutomateZero
            </SectionBadge>
            <h2 className="mt-6 font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight leading-[1.1] text-[#090909]">
              A Partner Who{' '}
              <HighlightWipe variant="coral" surface="light">
                Understands Your Business.
              </HighlightWipe>
            </h2>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 items-stretch">
            {WHY_AUTOMATEZERO.map((item) => (
              <ScrollCard
                key={item.title}
                exitStart={0.78}
                exitEnd={0.99}
                className="h-full"
              >
                <OffsetCard
                  tone="light"
                  className="h-full"
                  innerClassName="p-6 sm:p-7 flex flex-col justify-between gap-4"
                >
                  <div>
                    <span
                      aria-hidden="true"
                      className="block h-1 w-8 rounded-full bg-gradient-to-r from-[#FF9D7E] via-[#FF7A91] to-[#FF9EB5]"
                    />
                    <h3 className="mt-4 font-display text-xl font-semibold leading-snug text-[#090909]">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#58584F]">
                      {item.description}
                    </p>
                  </div>
                </OffsetCard>
              </ScrollCard>
            ))}
          </div>
        </div>
      </section>

      {/* About AutomateZero Section directly after Why AutomateZero */}
      <Suspense fallback={null}>
        <AboutSection />
      </Suspense>

      {/* FAQ Section directly before Contact */}
      <Suspense fallback={null}>
        <FaqSection />
      </Suspense>

      {/* Contact Form Section directly above Footer */}
      <Suspense fallback={null}>
        <ContactFormSection id="contact" badgeLabel="Let's Talk" />
      </Suspense>
    </div>
  );
}
