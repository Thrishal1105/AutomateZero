import { ArrowUpRight, Linkedin } from 'lucide-react';
import { ABOUT_CONTENT, BRAND, TEAM_MEMBERS, type TeamMemberProfile } from '@/data/siteContent';
import { CloudinaryImage } from './ui/CloudinaryImage';
import {
  HighlightWipe,
  Reveal,
  ScrollCard,
  SectionBadge,
} from './ui/ScrollMotion';

function FounderAvatar({ member }: { member: TeamMemberProfile }) {
  return (
    <div className="relative w-[82px] h-[96px] sm:w-[106px] sm:h-[124px] shrink-0 overflow-hidden rounded-xl bg-[#e7e5da] border border-black/[0.06]">
      <CloudinaryImage
        src={member.avatar}
        alt={`${member.name} — ${member.subheading}`}
        width={106}
        height={124}
        sizes="(max-width: 640px) 82px, 106px"
        loading="lazy"
        className="h-full w-full object-cover object-top select-none"
        draggable={false}
      />
    </div>
  );
}

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-20 bg-[#f4f4ec] py-20 sm:py-28 border-t border-black/[0.08] overflow-x-clip"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Heading & Intro Copy from Original About Section */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12 lg:items-start">
          <Reveal className="lg:col-span-6">
            <SectionBadge tone="on-paper">
              About {BRAND.name}
            </SectionBadge>

            <h2
              id="about-heading"
              className="mt-6 font-display text-[clamp(2.25rem,4.5vw,3.5rem)] font-bold tracking-tight leading-[1.1] text-[#090909]"
            >
              <span className="block">More Than a Service Provider.</span>
              <span className="block mt-1">
                <span>A Partner in </span>
                <HighlightWipe variant="coral" surface="light">
                  Your Growth.
                </HighlightWipe>
              </span>
            </h2>
          </Reveal>

          <Reveal
            delay={0.08}
            className="lg:col-span-6 lg:pt-8 space-y-4 text-[15px] sm:text-[17px] leading-relaxed text-[#58584F]"
          >
            {ABOUT_CONTENT.introParagraphs.map((paragraph, idx) => (
              <p
                key={paragraph}
                className={
                  idx === 2
                    ? 'pt-1 font-display text-base sm:text-lg font-semibold text-[#090909]'
                    : ''
                }
              >
                {paragraph}
              </p>
            ))}
          </Reveal>
        </div>

        {/* Team Member Cards */}
        <div className="mt-12 sm:mt-14 grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-2 items-stretch">
          {TEAM_MEMBERS.map((member, idx) => (
            <ScrollCard
              key={member.name}
              exitStart={idx === 0 ? 0.78 : 0.8}
              exitEnd={1}
              className="h-full"
            >
              <article className="group relative h-full flex flex-col justify-between rounded-2xl border border-black/[0.09] bg-white p-6 sm:p-8 shadow-[0_8px_28px_-14px_rgba(9,9,9,0.08)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#FF8FA3]/55 hover:shadow-[4px_4px_0px_0px_rgba(255,139,160,0.85),0_18px_40px_-20px_rgba(9,9,9,0.12)]">
                {/* Profile Header */}
                <div className="flex items-start gap-4 sm:gap-5">
                  <FounderAvatar member={member} />

                  <div className="min-w-0 flex-1 pt-0.5">
                    <h3 className="font-display text-xl sm:text-[23px] font-bold tracking-tight leading-snug text-[#090909]">
                      {member.name}
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm font-medium leading-snug text-[#C41E45]">
                      {member.subheading}
                    </p>

                    <div className="mt-4">
                      <a
                        href={member.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${member.name} on LinkedIn`}
                        className="inline-flex items-center gap-2 rounded-lg bg-[#090909] px-4 py-2 text-xs sm:text-[13px] font-semibold text-white hover:bg-[#1e1e22] active:scale-[0.98] transition-all duration-150"
                      >
                        <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>LinkedIn</span>
                        <ArrowUpRight className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>

                {/* Bio */}
                <div className="mt-6 pt-5 border-t border-black/[0.08] flex-1">
                  <p className="text-sm sm:text-[15px] leading-relaxed text-[#58584F]">
                    {member.bio}
                  </p>
                </div>

                {/* Focus Areas */}
                <div className="mt-5 pt-4 border-t border-black/[0.08]">
                  <p className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#6E6E66]">
                    Focus Areas
                  </p>
                  <p className="mt-1.5 text-xs sm:text-[13px] font-medium leading-relaxed text-[#090909]">
                    {member.focusAreas}
                  </p>
                </div>
              </article>
            </ScrollCard>
          ))}
        </div>
      </div>
    </section>
  );
}
