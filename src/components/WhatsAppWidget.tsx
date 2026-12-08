'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, m, useReducedMotion } from 'motion/react';
import { ArrowUpRight, ChevronDown, X } from 'lucide-react';
import {
  BRAND,
  getOptionalWhatsAppUrl,
  getWhatsAppWebUrl,
} from '@/data/siteContent';

interface QuickTopic {
  id: string;
  label: string;
  message: string;
}

const DEFAULT_MESSAGE =
  'Hello AutomateZero, I would like to discuss a website, business solution, digital marketing, or automation project.';

const QUICK_TOPICS: QuickTopic[] = [
  {
    id: 'web',
    label: 'Websites & Apps',
    message:
      'Hello AutomateZero, I would like to discuss a Website & Application Development project for my business.',
  },
  {
    id: 'business',
    label: 'Business Solutions',
    message:
      'Hello AutomateZero, I would like to discuss Business Management Solutions (CRM, dashboards, or custom tools).',
  },
  {
    id: 'marketing',
    label: 'Marketing & SEO',
    message:
      'Hello AutomateZero, I would like to discuss Digital Marketing & SEO to improve our online visibility.',
  },
  {
    id: 'automation',
    label: 'AI & Automation',
    message:
      'Hello AutomateZero, I would like to discuss AI Content & Business Workflow Automation.',
  },
];

function WhatsAppIcon({ className = 'h-6 w-6' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M16.004 3.2c-7.058 0-12.8 5.742-12.8 12.8 0 2.257.59 4.46 1.71 6.398L3.2 28.8l6.588-1.694A12.74 12.74 0 0 0 16.004 28.8c7.058 0 12.8-5.742 12.8-12.8s-5.742-12.8-12.8-12.8Zm0 23.416c-1.997 0-3.954-.538-5.66-1.554l-.405-.24-3.91 1.005 1.044-3.812-.264-.42A10.58 10.58 0 0 1 5.388 16c0-5.854 4.762-10.616 10.616-10.616 5.854 0 10.616 4.762 10.616 10.616 0 5.854-4.762 10.616-10.616 10.616Zm5.822-7.95c-.319-.16-1.886-.93-2.178-1.037-.292-.106-.505-.16-.718.16-.213.319-.824 1.037-1.01 1.25-.186.213-.372.24-.691.08-.319-.16-1.347-.497-2.565-1.583-.948-.846-1.588-1.89-1.774-2.209-.186-.319-.02-.491.14-.65.143-.143.319-.372.479-.558.16-.186.213-.319.319-.532.106-.213.053-.399-.027-.558-.08-.16-.718-1.73-.984-2.368-.259-.622-.522-.538-.718-.548-.186-.009-.399-.011-.612-.011s-.558.08-.851.399c-.292.319-1.117 1.091-1.117 2.661s1.144 3.087 1.303 3.3c.16.213 2.25 3.436 5.45 4.818.761.329 1.355.525 1.819.672.764.243 1.46.209 2.01.127.613-.092 1.886-.771 2.152-1.516.266-.745.266-1.383.186-1.516-.08-.133-.292-.213-.612-.372Z" />
    </svg>
  );
}

export function WhatsAppWidget() {
  const reduced = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);
  const [message, setMessage] = useState(DEFAULT_MESSAGE);
  const widgetRef = useRef<HTMLDivElement>(null);
  const fabButtonRef = useRef<HTMLButtonElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    if (open) {
      wasOpenRef.current = true;
      const raf = window.requestAnimationFrame(() => {
        textareaRef.current?.focus();
      });
      return () => window.cancelAnimationFrame(raf);
    }
    if (wasOpenRef.current) {
      wasOpenRef.current = false;
      fabButtonRef.current?.focus();
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
      }
    };

    const handleClickOutside = (e: MouseEvent) => {
      if (widgetRef.current && !widgetRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [open]);

  const handleTopicSelect = (topic: QuickTopic) => {
    if (selectedTopic === topic.id) {
      setSelectedTopic(null);
      setMessage(DEFAULT_MESSAGE);
      return;
    }
    setSelectedTopic(topic.id);
    setMessage(topic.message);
  };

  const trimmedMessage = message.trim() || DEFAULT_MESSAGE;
  const waMeUrl = getOptionalWhatsAppUrl(trimmedMessage);
  const waWebUrl = getWhatsAppWebUrl(trimmedMessage);

  return (
    <div
      ref={widgetRef}
      className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-50 flex flex-col items-end transform-gpu"
    >
      {/* Compact Quick-Chat Popup Card */}
      <AnimatePresence>
        {open && (
          <m.div
            id="whatsapp-quick-chat"
            role="dialog"
            aria-label="Chat with AutomateZero on WhatsApp"
            initial={
              reduced
                ? { opacity: 1 }
                : { opacity: 0, y: 12, scale: 0.96 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              reduced
                ? { opacity: 0 }
                : { opacity: 0, y: 8, scale: 0.96 }
            }
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="mb-2.5 w-[calc(100vw-2rem)] max-w-[296px] sm:max-w-[308px] overflow-hidden rounded-2xl border border-white/[0.12] bg-[#0e0e10]/96 backdrop-blur-xl text-white shadow-[0_24px_60px_-14px_rgba(0,0,0,0.85)] origin-bottom-right"
          >
            {/* Card Header */}
            <div className="flex items-center justify-between gap-2.5 border-b border-white/[0.08] px-3.5 py-2.5">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_4px_12px_-3px_rgba(37,211,102,0.5)]">
                  <WhatsAppIcon className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="font-display text-[13.5px] font-bold tracking-tight text-white leading-tight truncate">
                    {BRAND.name}
                  </p>
                  <p className="mt-0.5 font-mono text-[10.5px] text-white/70 truncate">
                    {BRAND.whatsapp.display} · WhatsApp
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close WhatsApp chat widget"
                className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-white/70 hover:bg-white/[0.08] hover:text-white transition-colors cursor-pointer"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            {/* Card Body */}
            <div className="p-3.5 space-y-2.5">
              <p className="text-xs leading-snug text-white/75">
                Send a quick message on WhatsApp to discuss your website, marketing, or automation goals.
              </p>

              {/* Quick Topic Chips */}
              <div
                role="group"
                aria-label="Select a topic to auto-fill your WhatsApp message"
                className="flex flex-wrap gap-1.5"
              >
                {QUICK_TOPICS.map((topic) => {
                  const isSelected = selectedTopic === topic.id;
                  return (
                    <button
                      key={topic.id}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => handleTopicSelect(topic)}
                      className={`rounded-lg border px-2.5 py-1 text-[11px] font-medium transition-all duration-150 cursor-pointer ${
                        isSelected
                          ? 'border-[#25D366]/75 bg-[#25D366]/14 text-white'
                          : 'border-white/[0.14] bg-white/[0.03] text-white/85 hover:border-white/30 hover:bg-white/[0.07]'
                      }`}
                    >
                      {topic.label}
                    </button>
                  );
                })}
              </div>

              {/* Editable Auto-Generated Message Preview */}
              <div>
                <label htmlFor="whatsapp-widget-message" className="sr-only">
                  WhatsApp message
                </label>
                <textarea
                  ref={textareaRef}
                  id="whatsapp-widget-message"
                  rows={2}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full rounded-lg border border-white/[0.12] bg-[#070708] px-3 py-2 text-xs leading-snug text-white placeholder:text-white/60 focus:border-[#25D366]/60 resize-none"
                />
              </div>

              {/* Primary WhatsApp CTA */}
              <div className="space-y-1.5 pt-0.5">
                <a
                  href={waMeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-1.5 rounded-full bg-[#25D366] hover:bg-[#22c55e] active:scale-[0.99] px-4 py-2.5 text-xs font-semibold text-[#06180d] shadow-[0_10px_22px_-8px_rgba(37,211,102,0.5)] transition-all duration-150"
                >
                  <WhatsAppIcon className="h-3.5 w-3.5" />
                  <span>Chat on WhatsApp</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>

                <a
                  href={waWebUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-center text-[11px] font-medium text-white/70 hover:text-white transition-colors"
                >
                  Open directly in WhatsApp Web →
                </a>
              </div>
            </div>
          </m.div>
        )}
      </AnimatePresence>

      {/* Bottom-Right Floating Green WhatsApp Button */}
      <button
        ref={fabButtonRef}
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-controls="whatsapp-quick-chat"
        aria-label={open ? 'Close WhatsApp quick chat' : 'Chat on WhatsApp'}
        className="flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_12px_28px_-6px_rgba(37,211,102,0.58)] hover:bg-[#22c55e] hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF957A] focus-visible:ring-2 focus-visible:ring-[#090909] transition-all duration-200 cursor-pointer"
      >
        {open ? (
          <ChevronDown className="h-5 w-5 stroke-[2.5]" aria-hidden="true" />
        ) : (
          <WhatsAppIcon className="h-6 w-6" />
        )}
      </button>
    </div>
  );
}
