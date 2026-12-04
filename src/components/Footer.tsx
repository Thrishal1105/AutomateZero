'use client';

import React from 'react';
import Link from 'next/link';
import {
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Youtube,
} from 'lucide-react';
import { useUIState } from '@/context/UIStateContext';
import {
  BRAND,
  SERVICE_CATEGORIES,
  getOptionalWhatsAppUrl,
  type ServiceId,
} from '@/data/siteContent';
import { BrandLogo } from './BrandLogo';

export function Footer() {
  const { navigate } = useUIState();
  const whatsAppUrl = getOptionalWhatsAppUrl(
    'Hello AutomateZero, I would like to discuss a project.'
  );

  const handleRoute = (
    e: React.MouseEvent<HTMLAnchorElement>,
    path: string,
    hash?: string,
    selectServiceTab?: ServiceId
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    navigate(
      path,
      hash || selectServiceTab ? { hash, selectServiceTab } : undefined
    );
  };

  const socialIconClass =
    'inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/[0.02] text-white/75 hover:border-[#FF957A]/60 hover:bg-white/[0.06] hover:text-[#FF957A] transition-all duration-150';

  return (
    <footer
      data-nav-surface="dark"
      className="relative overflow-hidden border-t border-white/[0.08] bg-[#090909] text-white"
    >
      {/* Upper Structured Footer Grid */}
      <div className="mx-auto max-w-6xl px-5 sm:px-8 pt-14 pb-12 sm:pt-20 sm:pb-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 md:grid-cols-12 md:gap-8 lg:gap-10">
          {/* Brand Column */}
          <div className="sm:col-span-2 md:col-span-5 space-y-5">
            <Link
              href="/"
              onClick={(e) => handleRoute(e, '/')}
              aria-label="AutomateZero Home"
              className="inline-flex items-center rounded-md"
            >
              <BrandLogo variant="horizontal" size="md" tone="on-dark" />
            </Link>

            <div className="space-y-1.5 max-w-sm">
              <p className="text-sm font-medium text-white/85">
                {BRAND.positioning}
              </p>
              <p className="text-xs font-medium text-[#FF957A]">
                {BRAND.tagline}
              </p>
              <p className="pt-1 text-sm leading-relaxed text-white/55">
                {BRAND.footerDescription}
              </p>
            </div>

            <p className="pt-2 text-xs text-white/60">{BRAND.copyright}</p>
          </div>

          {/* Quick Links Column */}
          <div className="md:col-span-2">
            <h3 className="text-sm font-semibold text-white">Quick Links</h3>
            <ul className="mt-5 space-y-3 text-sm text-white/60">
              {[
                { label: 'Home', path: '/' },
                { label: 'Services', path: '/', hash: 'services' },
                { label: 'Our Work', path: '/work' },
                { label: 'About', path: '/', hash: 'about' },
                { label: 'Contact', path: '/', hash: 'contact' },
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.hash ? `${link.path}#${link.hash}` : link.path}
                    onClick={(e) => handleRoute(e, link.path, link.hash)}
                    className="hover:text-[#FF957A] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Column */}
          <div className="md:col-span-2">
            <h3 className="text-sm font-semibold text-white">Services</h3>
            <ul className="mt-5 space-y-3 text-sm text-white/60">
              {SERVICE_CATEGORIES.map((service) => (
                <li key={service.id}>
                  <Link
                    href="/#services"
                    onClick={(e) =>
                      handleRoute(e, '/', 'services', service.id)
                    }
                    className="hover:text-[#FF957A] transition-colors"
                  >
                    {service.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="sm:col-span-2 md:col-span-3">
            <h3 className="text-sm font-semibold text-white">Contact</h3>

            <div className="mt-5 space-y-3.5 text-sm">
              <a
                href={`mailto:${BRAND.email}`}
                className="inline-flex items-center gap-2.5 text-white/75 hover:text-[#FF957A] transition-colors break-all"
              >
                <Mail
                  className="h-4 w-4 shrink-0 text-[#FF957A]"
                  aria-hidden="true"
                />
                <span>{BRAND.email}</span>
              </a>

              <div className="flex items-center gap-2.5 text-white/75">
                <MapPin
                  className="h-4 w-4 shrink-0 text-[#FF957A]"
                  aria-hidden="true"
                />
                <span>{BRAND.location}</span>
              </div>

              {/* Rounded-square outlined icon row */}
              <div className="flex flex-wrap items-center gap-2.5 pt-2">
                <a
                  href={`mailto:${BRAND.email}`}
                  aria-label={`Email ${BRAND.name}`}
                  title={BRAND.email}
                  className={socialIconClass}
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </a>

                {whatsAppUrl && (
                  <a
                    href={whatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="WhatsApp"
                    title="WhatsApp"
                    className={socialIconClass}
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}

                <a
                  href={BRAND.socials.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="AutomateZero on YouTube"
                  title="YouTube"
                  className={socialIconClass}
                >
                  <Youtube className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href={BRAND.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="AutomateZero on Instagram"
                  title="Instagram"
                  className={socialIconClass}
                >
                  <Instagram className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href={BRAND.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="AutomateZero on LinkedIn"
                  title="LinkedIn"
                  className={socialIconClass}
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Lower Dotted-Grid Oversized Gradient Wordmark Band */}
      <div
        aria-hidden="true"
        className="relative border-t border-white/[0.08] bg-[#090909] overflow-hidden select-none"
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.065)_1px,transparent_1px)] [background-size:20px_20px]" />

        <div className="relative mx-auto max-w-[1440px] px-2 sm:px-6 pt-8 sm:pt-14">
          <p className="font-display font-bold tracking-[-0.03em] leading-[0.82] text-center whitespace-nowrap text-[13vw] sm:text-[13.5vw] xl:text-[196px] bg-gradient-to-b from-[#B97B6E] via-[#6F3B44] to-[#140E10] bg-clip-text text-transparent translate-y-[8%]">
            Automate Zero
          </p>
        </div>
      </div>
    </footer>
  );
}
