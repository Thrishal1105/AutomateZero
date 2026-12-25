'use client';

import { useState } from 'react';
import { AnimatePresence, m, useReducedMotion } from 'motion/react';
import { Minus, Plus } from 'lucide-react';
import { FAQ_ITEMS } from '@/data/siteContent';
import { Reveal, SectionBadge } from './ui/ScrollMotion';

export function FaqSection() {
  const reduced = useReducedMotion();
  const [openId, setOpenId] = useState<string | null>(null);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="bg-[#f4f4ec] py-20 sm:py-24 border-t border-black/[0.08] overflow-x-clip"
    >
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <Reveal className="text-center">
          <SectionBadge tone="on-paper" align="center">
            Frequently Asked Questions
          </SectionBadge>
          <h2
            id="faq-heading"
            className="mt-6 font-display text-4xl sm:text-5xl font-bold tracking-tight leading-[1.1] text-[#090909]"
          >
            Got questions?
          </h2>
          <p className="mt-3 mx-auto max-w-xl text-base sm:text-lg leading-relaxed text-[#58584F]">
            Find answers to common questions about working with us.
          </p>
        </Reveal>

        <div className="mt-10 sm:mt-12 mx-auto max-w-2xl space-y-3.5">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            const triggerId = `faq-trigger-${item.id}`;
            const panelId = `faq-panel-${item.id}`;

            return (
              <div key={item.id}>
                <button
                  type="button"
                  id={triggerId}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleItem(item.id)}
                  className="group flex w-full items-center gap-3 sm:gap-3.5 text-left cursor-pointer rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C41E45]"
                >
                  <span
                    className={`inline-block max-w-[calc(100%-2.75rem)] rounded-2xl rounded-bl-md border px-4 py-3 sm:px-5 sm:py-3.5 text-sm sm:text-[15px] font-medium leading-snug transition-all duration-200 ${isOpen
                        ? 'bg-[#090909] text-white border-[#FF957A]/65 shadow-[0_8px_22px_-12px_rgba(255,149,122,0.6)]'
                        : 'bg-[#141414] text-white border-white/[0.06] group-hover:bg-[#1f1f22] group-hover:border-[#FF957A]/30'
                      }`}
                  >
                    {item.question}
                  </span>

                  <span
                    aria-hidden="true"
                    className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors duration-200 ${isOpen
                        ? 'bg-[#FF957A] text-[#090909]'
                        : 'text-[#58584F] group-hover:bg-black/[0.06] group-hover:text-[#090909]'
                      }`}
                  >
                    {isOpen ? (
                      <Minus className="h-4 w-4" />
                    ) : (
                      <Plus className="h-4 w-4" />
                    )}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <m.div
                      id={panelId}
                      role="region"
                      aria-labelledby={triggerId}
                      initial={
                        reduced
                          ? { opacity: 1 }
                          : { opacity: 0, height: 0, y: -6 }
                      }
                      animate={{ opacity: 1, height: 'auto', y: 0 }}
                      exit={
                        reduced
                          ? { opacity: 0 }
                          : { opacity: 0, height: 0, y: -4 }
                      }
                      transition={{
                        duration: reduced ? 0.01 : 0.24,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="overflow-hidden"
                    >
                      <div className="flex justify-end pt-2.5 pl-8 sm:pl-16">
                        <p className="max-w-[92%] sm:max-w-[82%] rounded-2xl rounded-br-md border border-black/[0.08] bg-white px-4 py-3 sm:px-5 sm:py-3.5 text-sm sm:text-[15px] leading-relaxed text-[#090909]/85 shadow-[0_8px_22px_-16px_rgba(9,9,9,0.16)]">
                          {item.answer}
                        </p>
                      </div>
                    </m.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
