import { Suspense } from 'react';
import dynamic from 'next/dynamic';
import { ArrowRight } from 'lucide-react';
import { PORTFOLIO_PROJECTS, WHY_AUTOMATEZERO } from '@/data/siteContent';
import { HeroSection } from './HeroSection';
import { AboutSection } from './AboutSection';
import { Button } from './ui/Button';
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
const ProjectPreviewFrame = dynamic(() =>
  import('./ProjectPreviewFrame').then((mod) => mod.ProjectPreviewFrame)
);
const ContactFormSection = dynamic(() =>
  import('./ContactFormSection').then((mod) => mod.ContactFormSection)
);

export function HomeView() {
  const [featuredProject, ...secondaryProjects] = PORTFOLIO_PROJECTS;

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
          <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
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
            <p className="max-w-md text-sm sm:text-base leading-relaxed text-[#58584F]">
              We believe the best way to understand our work is to see it. Explore selected websites and digital solutions that demonstrate our approach to design, development, and problem-solving.
            </p>
          </Reveal>

          <div className="mt-12 sm:mt-14 space-y-8 lg:space-y-10">
            {/* Featured Dark Full-Width Offset Card */}
            {featuredProject && (
              <ScrollCard exitStart={0.76} exitEnd={0.98}>
                <OffsetCard
                  as="article"
                  tone="dark"
                  innerClassName="grid grid-cols-1 lg:grid-cols-12 items-stretch"
                >
                  <div className="lg:col-span-7 border-b lg:border-b-0 lg:border-r border-[#FF957A]/20">
                    <Suspense fallback={null}>
                      <ProjectPreviewFrame project={featuredProject} compact />
                    </Suspense>
                  </div>
                  <div className="lg:col-span-5 p-6 sm:p-10 lg:p-11 flex flex-col justify-between gap-7">
                    <div>
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-white/60">
                        <span className="font-mono font-medium text-[#FF957A]">
                          {featuredProject.status}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{featuredProject.category}</span>
                      </div>

                      <h3 className="mt-4 font-display text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight leading-[1.12] text-white">
                        {featuredProject.name}
                      </h3>

                      <p className="mt-4 text-sm sm:text-base leading-relaxed text-white/70">
                        {featuredProject.shortDescription}
                      </p>

                      <p className="mt-4 text-xs leading-relaxed text-[#FF957A]">
                        {featuredProject.assetNote}
                      </p>
                    </div>

                    <div className="pt-5 border-t border-white/12 flex flex-wrap items-center gap-3">
                      <Button
                        to={`/work/${featuredProject.slug}`}
                        variant="primary"
                        size="md"
                      >
                        <span>View Project Details</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Button>
                    </div>
                  </div>
                </OffsetCard>
              </ScrollCard>
            )}

            {/* Editorial Light Card for Secondary Project + Portfolio CTA Card */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 items-stretch">
              {secondaryProjects.map((project) => (
                <ScrollCard
                  key={project.slug}
                  exitStart={0.74}
                  exitEnd={0.96}
                  className="h-full"
                >
                  <OffsetCard
                    as="article"
                    tone="light"
                    className="h-full"
                    innerClassName="flex flex-col justify-between"
                  >
                    <div className="border-b border-[#FF957A]/20">
                      <Suspense fallback={null}>
                        <ProjectPreviewFrame project={project} compact />
                      </Suspense>
                    </div>
                    <div className="p-6 sm:p-9 flex-1 flex flex-col justify-between gap-6">
                      <div>
                        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#58584F]">
                          <span className="font-mono font-medium text-[#C41E45]">
                            {project.status}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{project.category}</span>
                        </div>

                        <h3 className="mt-3.5 font-display text-2xl sm:text-[28px] font-semibold tracking-tight leading-[1.16] text-[#090909]">
                          {project.name}
                        </h3>

                        <p className="mt-3.5 text-[15px] leading-relaxed text-[#58584F]">
                          {project.shortDescription}
                        </p>

                        <p className="mt-4 pt-3.5 border-t border-black/[0.08] text-xs leading-relaxed text-[#58584F]">
                          <span className="font-mono font-medium text-[#C41E45]">
                            {project.status}
                          </span>
                          {' · '}
                          {project.assetNote}
                        </p>
                      </div>

                      <div className="pt-5 border-t border-black/10 flex items-center">
                        <Button
                          to={`/work/${project.slug}`}
                          variant="dark"
                          size="md"
                        >
                          <span>Inspect Concept</span>
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </Button>
                      </div>
                    </div>
                  </OffsetCard>
                </ScrollCard>
              ))}

              {/* Explore Full Portfolio Card */}
              <ScrollCard exitStart={0.77} exitEnd={1} className="h-full">
                <OffsetCard
                  tone="dark"
                  className="h-full"
                  innerClassName="p-6 sm:p-10 flex flex-col justify-between gap-8"
                >
                  <div>
                    <span className="font-mono text-xs font-medium text-[#FF957A]">
                      Portfolio Archive
                    </span>
                    <h3 className="mt-4 font-display text-2xl sm:text-3xl font-semibold tracking-tight leading-[1.15] text-white">
                      Explore Every Project, Preview, and Solution Breakdown.
                    </h3>
                    <p className="mt-4 text-sm sm:text-base leading-relaxed text-white/68">
                      Inspect project requirements, layout previews across desktop and mobile screens, and see how AutomateZero approaches practical business websites.
                    </p>
                  </div>

                  <div className="pt-5 border-t border-white/12 flex flex-wrap items-center gap-3">
                    <Button to="/work" variant="primary" size="md">
                      <span>View All Projects</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Button>
                  </div>
                </OffsetCard>
              </ScrollCard>
            </div>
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

      {/* Contact Form Section directly above Footer */}
      <Suspense fallback={null}>
        <ContactFormSection id="contact" badgeLabel="Let's Talk" />
      </Suspense>
    </div>
  );
}
