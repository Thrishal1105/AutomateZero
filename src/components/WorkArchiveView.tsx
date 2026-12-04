'use client';

import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import {
  PORTFOLIO_PROJECTS,
  type ProjectStatus,
} from '@/data/siteContent';
import { ProjectPreviewFrame } from './ProjectPreviewFrame';
import { Button } from './ui/Button';
import {
  HighlightWipe,
  LineReveal,
  OffsetCard,
  Reveal,
  ScrollCard,
  SectionBadge,
} from './ui/ScrollMotion';

type FilterValue = 'All' | ProjectStatus;

export function WorkArchiveView() {
  const [filter, setFilter] = useState<FilterValue>('All');

  const filteredProjects =
    filter === 'All'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.status === filter);

  const filterOptions: FilterValue[] = ['All', 'Client Project', 'Concept'];

  return (
    <div>
      {/* Obsidian Hero */}
      <section
        data-nav-surface="dark"
        className="relative overflow-hidden bg-[#090909] text-white pt-28 pb-16 sm:pt-32 sm:pb-24"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.07)_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_40%,black_30%,transparent_100%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 inset-x-0 h-[30rem] bg-[radial-gradient(ellipse_60%_55%_at_50%_35%,rgba(255,155,125,0.14),rgba(255,142,163,0.07)_46%,transparent_76%)]"
        />

        <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal immediate>
            <SectionBadge tone="on-dark" immediate>
              Our Work
            </SectionBadge>
          </Reveal>

          <h1 className="mt-6 max-w-4xl font-display text-[clamp(2.25rem,4.5vw,3.75rem)] font-bold tracking-tight leading-[1.1] text-white">
            <LineReveal delay={0.08}>Real Ideas. Practical Solutions. </LineReveal>
            <LineReveal delay={0.16} className="py-2 -my-1 px-2 -mx-2">
              <HighlightWipe variant="coral" surface="dark" immediate delay={0.32}>
                Meaningful Experiences.
              </HighlightWipe>
            </LineReveal>
          </h1>

          <Reveal immediate delay={0.24}>
            <p className="mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-white/68">
              Explore selected projects, website concepts, and digital experiences created by AutomateZero. Every project begins with understanding a requirement and turning it into a practical solution.
            </p>
          </Reveal>

          <Reveal immediate delay={0.3} className="mt-9">
            <div
              role="group"
              aria-label="Filter projects by type"
              className="inline-flex flex-wrap items-center gap-2"
            >
              {filterOptions.map((option) => {
                const active = filter === option;
                return (
                  <button
                    key={option}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setFilter(option)}
                    className={`rounded-full px-5 py-2 text-sm font-semibold whitespace-nowrap transition-all duration-150 cursor-pointer ${
                      active
                        ? 'bg-gradient-to-r from-[#FF9B7D] to-[#FF879B] text-[#090909]'
                        : 'border border-white/15 bg-white/[0.04] text-white hover:bg-white/10'
                    }`}
                  >
                    {option === 'All' ? 'All Work' : option}
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Portfolio Cards on Warm Paper */}
      <section className="bg-[#f4f4ec] py-20 sm:py-24 overflow-x-clip">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 space-y-10">
          {filteredProjects.map((project, idx) => {
            const isFeaturedDark = idx === 0;
            return (
              <ScrollCard key={project.slug} exitStart={0.76} exitEnd={0.98}>
                <OffsetCard
                  as="article"
                  tone={isFeaturedDark ? 'dark' : 'light'}
                  innerClassName="grid grid-cols-1 lg:grid-cols-12 items-stretch"
                >
                  <div className="lg:col-span-7 border-b lg:border-b-0 lg:border-r border-[#FF957A]/20">
                    <ProjectPreviewFrame project={project} />
                  </div>

                  <div className="lg:col-span-5 p-6 sm:p-10 flex flex-col justify-between gap-7">
                    <div>
                      <div
                        className={`flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs ${
                          isFeaturedDark ? 'text-white/60' : 'text-[#58584F]'
                        }`}
                      >
                        <span
                          className={`font-mono font-medium ${
                            isFeaturedDark ? 'text-[#FF957A]' : 'text-[#C41E45]'
                          }`}
                        >
                          {project.status}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{project.category}</span>
                      </div>

                      <h2
                        className={`mt-4 font-display text-2xl sm:text-3xl font-semibold tracking-tight leading-[1.14] ${
                          isFeaturedDark ? 'text-white' : 'text-[#090909]'
                        }`}
                      >
                        {project.name}
                      </h2>

                      <p
                        className={`mt-3.5 text-sm sm:text-base leading-relaxed ${
                          isFeaturedDark ? 'text-white/70' : 'text-[#58584F]'
                        }`}
                      >
                        {project.shortDescription}
                      </p>

                      <ul
                        className={`mt-5 space-y-2.5 border-t pt-4 text-sm ${
                          isFeaturedDark
                            ? 'border-white/10 text-white/80'
                            : 'border-black/10 text-[#090909]'
                        }`}
                      >
                        {project.documentedFeatures.slice(0, 3).map((feature) => (
                          <li key={feature} className="flex items-start gap-2.5">
                            <Check
                              className={`mt-1 h-3.5 w-3.5 shrink-0 ${
                                isFeaturedDark ? 'text-[#FF957A]' : 'text-[#C41E45]'
                              }`}
                              aria-hidden="true"
                            />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div
                      className={`pt-5 border-t flex flex-wrap items-center justify-between gap-3 ${
                        isFeaturedDark ? 'border-white/12' : 'border-black/10'
                      }`}
                    >
                      <Button
                        to={`/work/${project.slug}`}
                        variant={isFeaturedDark ? 'primary' : 'dark'}
                        size="md"
                      >
                        <span>Inspect Project Details</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Button>

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`inline-flex items-center gap-1 text-xs font-semibold ${
                            isFeaturedDark
                              ? 'text-[#FF957A] hover:text-white'
                              : 'text-[#C41E45] hover:text-[#090909]'
                          }`}
                        >
                          <span>Live Site</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                </OffsetCard>
              </ScrollCard>
            );
          })}
        </div>
      </section>

      {/* Coral Closing CTA */}
      <section
        data-nav-surface="coral"
        className="bg-gradient-to-br from-[#FFA88C] via-[#FF8EA3] to-[#FFA6B8] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="max-w-xl">
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#090909]">
              Have a Similar Idea? Let&apos;s Discuss It.
            </h2>
            <p className="mt-3 text-base sm:text-lg leading-relaxed text-[#090909]/75">
              Whether you are launching a new business website or updating an existing digital presence, we can plan the right approach together.
            </p>
          </div>
          <Button to="/" hash="contact" variant="dark" size="lg" className="self-start md:self-auto">
            <span>Start a Conversation</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>
      </section>
    </div>
  );
}
