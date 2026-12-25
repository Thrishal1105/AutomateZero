'use client';

import React, { useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Instagram,
  Linkedin,
  Mail,
  MessageCircle,
  Send,
  X,
  Youtube,
} from 'lucide-react';
import {
  BRAND,
  SERVICE_CATEGORIES,
  getOptionalWhatsAppUrl,
} from '@/data/siteContent';
import { useUIState } from '@/context/UIStateContext';
import {
  HighlightWipe,
  Reveal,
  ScrollCard,
  SectionBadge,
} from './ui/ScrollMotion';

interface FormValues {
  name: string;
  email: string;
  company: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;
type SubmitState = 'idle' | 'submitting' | 'submitted' | 'ready' | 'error';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

interface ContactFormSectionProps {
  id?: string;
  badgeLabel?: string;
  headlineTop?: string;
  headlineHighlight?: string;
  description?: string;
  headingLevel?: 'h1' | 'h2';
  sectionClassName?: string;
  showSocialRow?: boolean;
  immediate?: boolean;
}

export function ContactFormSection({
  id = 'contact-form',
  badgeLabel = "Let's Talk",
  headlineTop = 'Ready to take your',
  headlineHighlight = 'business forward?',
  description = "Tell us what your business is working on. We'll map out practical next steps across web design, business tools, digital marketing, and automation.",
  headingLevel = 'h2',
  sectionClassName = 'scroll-mt-20 bg-[#f4f4ec] py-20 sm:py-28 border-t border-black/[0.08] overflow-x-clip',
  showSocialRow = false,
  immediate = false,
}: ContactFormSectionProps) {
  const { preselectedService, setPreselectedService } = useUIState();
  const enquiryEndpoint = process.env.NEXT_PUBLIC_ENQUIRY_ENDPOINT?.trim() ?? '';
  const baseWhatsAppUrl = getOptionalWhatsAppUrl(
    'Hello AutomateZero, I would like to discuss my project requirements.'
  );

  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    company: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitState, setSubmitState] = useState<SubmitState>('idle');
  const [submitErrorMsg, setSubmitErrorMsg] = useState('');
  const [copied, setCopied] = useState(false);

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  const selectedServiceTitle =
    SERVICE_CATEGORIES.find((s) => s.id === preselectedService)?.title ??
    preselectedService;

  const validate = (draft: FormValues): FormErrors => {
    const next: FormErrors = {};
    if (!draft.name.trim()) {
      next.name = 'Please enter your name.';
    }
    if (!draft.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!EMAIL_PATTERN.test(draft.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!draft.message.trim() || draft.message.trim().length < 8) {
      next.message =
        'Please share a brief note about what you want to build or grow.';
    }
    return next;
  };

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
    if (submitState === 'ready' || submitState === 'error') {
      setSubmitState('idle');
    }
  };

  const buildPlainSummary = (): string => {
    const lines = [
      `Name: ${values.name.trim()}`,
      `Email: ${values.email.trim()}`,
      values.company.trim() ? `Company: ${values.company.trim()}` : null,
      selectedServiceTitle ? `Topic: ${selectedServiceTitle}` : null,
      '',
      'Message:',
      values.message.trim(),
    ].filter((line): line is string => line !== null);

    return lines.join('\n');
  };

  const buildMailtoHref = (): string => {
    const subject = `Project Enquiry — ${values.company.trim() || selectedServiceTitle || BRAND.name
      }`;
    return `mailto:${BRAND.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(buildPlainSummary())}`;
  };

  const buildFilledWhatsAppHref = (): string | null =>
    getOptionalWhatsAppUrl(buildPlainSummary());

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(buildPlainSummary());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      if (validationErrors.name) nameRef.current?.focus();
      else if (validationErrors.email) emailRef.current?.focus();
      else if (validationErrors.message) messageRef.current?.focus();
      return;
    }

    if (!enquiryEndpoint) {
      setSubmitState('ready');
      return;
    }

    setSubmitState('submitting');
    setSubmitErrorMsg('');

    try {
      const response = await fetch(enquiryEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          company: values.company.trim(),
          service: selectedServiceTitle,
          message: values.message.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error(`Submission returned status ${response.status}`);
      }

      setSubmitState('submitted');
      setPreselectedService('');
      setValues({
        name: '',
        email: '',
        company: '',
        message: '',
      });
    } catch {
      setSubmitState('error');
      setSubmitErrorMsg(
        `We could not send your message right now. Please try again or email us directly at ${BRAND.email}.`
      );
    }
  };

  const inputClass = (hasError?: boolean) =>
    `w-full rounded-none border bg-[#f4f4ec] px-3.5 py-3 text-sm text-[#090909] placeholder:text-[#66665E] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C41E45] ${hasError
      ? 'border-[#C41E45] focus:border-[#C41E45] bg-white'
      : 'border-black/15 hover:border-black/30 focus:border-[#090909] focus:bg-white'
    }`;

  const filledWhatsAppHref = buildFilledWhatsAppHref();
  const HeadingTag = headingLevel;

  const formCardContent = (
    <div className="relative pr-2.5 pb-2.5 sm:pr-3.5 sm:pb-3.5">
      {/* Solid Coral-Rose Offset Drop Layer matching reference screenshot */}
      <div
        aria-hidden="true"
        className="absolute inset-0 top-2.5 left-2.5 sm:top-3.5 sm:left-3.5 bg-gradient-to-br from-[#FF9B7D] via-[#FF849B] to-[#FF95AA]"
      />

      {/* Crisp White Form Container */}
      <div className="relative border border-black/12 bg-white p-6 sm:p-9 lg:p-11 shadow-[0_24px_60px_-30px_rgba(9,9,9,0.16)]">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h3 className="font-display text-2xl sm:text-[28px] font-bold tracking-tight text-[#090909]">
              Start a conversation
            </h3>
            <p className="mt-1.5 text-sm text-[#58584F]">
              {baseWhatsAppUrl
                ? 'Fill this out and send it straight to our WhatsApp.'
                : 'Fill this out and share your project details directly with our team.'}
            </p>
          </div>

          {selectedServiceTitle && (
            <span className="inline-flex items-center gap-1.5 border border-black/15 bg-[#f4f4ec] px-2.5 py-1 text-xs font-medium text-[#090909]">
              <span>{selectedServiceTitle}</span>
              <button
                type="button"
                onClick={() => setPreselectedService('')}
                aria-label="Clear selected service"
                className="text-[#58584F] hover:text-[#090909] cursor-pointer"
              >
                <X className="h-3 w-3" aria-hidden="true" />
              </button>
            </span>
          )}
        </div>

        {submitState === 'submitted' ? (
          <div
            role="status"
            className="mt-7 border border-black/12 bg-[#f4f4ec] p-6 space-y-4"
          >
            <div className="flex items-start gap-3">
              <CheckCircle2
                className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700"
                aria-hidden="true"
              />
              <div>
                <h4 className="font-display text-base font-semibold text-[#090909]">
                  Message Sent Successfully
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-[#58584F]">
                  Thank you for reaching out to AutomateZero. We have received your message and will follow up shortly.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setSubmitState('idle')}
              className="inline-flex items-center justify-center bg-[#090909] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#1c1c1e] transition-colors cursor-pointer"
            >
              Send Another Message
            </button>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            noValidate
            className="mt-6 sm:mt-7 space-y-4 sm:space-y-5"
          >
            {/* Row 1: Name & Email */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor={`${id}-name`}
                  className="mb-1.5 block text-xs sm:text-[13px] font-semibold text-[#090909]"
                >
                  Name
                </label>
                <input
                  ref={nameRef}
                  id={`${id}-name`}
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  value={values.name}
                  onChange={(e) => handleChange('name', e.target.value)}
                  placeholder="Your name"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? `${id}-name-error` : undefined}
                  className={inputClass(Boolean(errors.name))}
                />
                {errors.name && (
                  <p
                    id={`${id}-name-error`}
                    className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#C41E45]"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.name}</span>
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor={`${id}-email`}
                  className="mb-1.5 block text-xs sm:text-[13px] font-semibold text-[#090909]"
                >
                  Email
                </label>
                <input
                  ref={emailRef}
                  id={`${id}-email`}
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={values.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  placeholder="you@company.com"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? `${id}-email-error` : undefined}
                  className={inputClass(Boolean(errors.email))}
                />
                {errors.email && (
                  <p
                    id={`${id}-email-error`}
                    className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#C41E45]"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.email}</span>
                  </p>
                )}
              </div>
            </div>

            {/* Row 2: Company (optional) full-width matching reference */}
            <div>
              <label
                htmlFor={`${id}-company`}
                className="mb-1.5 block text-xs sm:text-[13px] font-semibold text-[#090909]"
              >
                Company{' '}
                <span className="font-normal text-[#6b6b62]">(optional)</span>
              </label>
              <input
                id={`${id}-company`}
                name="company"
                type="text"
                autoComplete="organization"
                value={values.company}
                onChange={(e) => handleChange('company', e.target.value)}
                placeholder="Your company or brand"
                className={inputClass(false)}
              />
            </div>

            {/* Row 3: Project Message */}
            <div>
              <label
                htmlFor={`${id}-message`}
                className="mb-1.5 block text-xs sm:text-[13px] font-semibold text-[#090909]"
              >
                What can we help build or grow?
              </label>
              <textarea
                ref={messageRef}
                id={`${id}-message`}
                name="message"
                rows={4}
                required
                value={values.message}
                onChange={(e) => handleChange('message', e.target.value)}
                placeholder="Tell us a little about your website, business tools, digital marketing, or automation goals..."
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? `${id}-message-error` : undefined}
                className={`${inputClass(Boolean(errors.message))} resize-y min-h-[120px]`}
              />
              {errors.message && (
                <p
                  id={`${id}-message-error`}
                  className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#C41E45]"
                >
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.message}</span>
                </p>
              )}
            </div>

            {submitState === 'error' && (
              <div
                role="alert"
                className="border border-[#C41E45]/40 bg-[#C41E45]/8 p-3.5 text-xs sm:text-sm text-[#C41E45]"
              >
                <div className="flex items-start gap-2.5">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <p>{submitErrorMsg}</p>
                </div>
              </div>
            )}

            {submitState === 'ready' && (
              <div
                role="status"
                className="border border-black/15 bg-[#f4f4ec] p-4 sm:p-5 space-y-3.5"
              >
                <div className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700"
                    aria-hidden="true"
                  />
                  <p className="text-xs sm:text-sm leading-relaxed text-[#090909]">
                    Your message is validated and ready to send. Open it directly in{' '}
                    {filledWhatsAppHref ? 'WhatsApp or email' : 'your email app'}, or copy it below.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  {filledWhatsAppHref && (
                    <a
                      href={filledWhatsAppHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-[#090909] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#1f1f22] transition-colors"
                    >
                      <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Open in WhatsApp</span>
                    </a>
                  )}

                  <a
                    href={buildMailtoHref()}
                    className="inline-flex items-center gap-2 bg-[#090909] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#1f1f22] transition-colors"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Send via Email ({BRAND.email})</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="inline-flex items-center gap-2 border border-black/20 bg-white px-4 py-2.5 text-xs font-semibold text-[#090909] hover:border-black/40 transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy Message</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}

            {/* Full-Width Sharp Black CTA Button with smooth brand gradient hover */}
            <button
              type="submit"
              disabled={submitState === 'submitting'}
              className="group relative w-full overflow-hidden bg-[#090909] active:scale-[0.995] text-white hover:text-[#090909] disabled:hover:text-white text-sm font-semibold py-3.5 sm:py-4 px-6 transition-colors duration-300 ease-in-out flex items-center justify-center gap-2.5 cursor-pointer disabled:opacity-60"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#FF9B7D] to-[#FF879B] opacity-0 transition-opacity duration-300 ease-in-out group-hover:opacity-100 group-disabled:opacity-0"
              />
              <span className="relative z-10">
                {submitState === 'submitting'
                  ? 'Sending message...'
                  : baseWhatsAppUrl
                    ? 'Send message on WhatsApp'
                    : 'Send message'}
              </span>
              <Send className="relative z-10 h-4 w-4" aria-hidden="true" />
            </button>
          </form>
        )}
      </div>
    </div>
  );

  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={sectionClassName}
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12 items-center">
          {/* Left Editorial Column */}
          <Reveal immediate={immediate} className="lg:col-span-5">
            <SectionBadge tone="on-paper">
              {badgeLabel}
            </SectionBadge>

            <HeadingTag
              id={`${id}-heading`}
              className="mt-6 font-display text-[clamp(2.25rem,4.5vw,3.5rem)] font-bold tracking-tight leading-[1.09] text-[#090909]"
            >
              <span className="block">{headlineTop}</span>
              <span className="block mt-1">
                <HighlightWipe variant="coral" surface="light" immediate={immediate}>
                  {headlineHighlight}
                </HighlightWipe>
              </span>
            </HeadingTag>

            <p className="mt-6 max-w-md text-[15px] sm:text-base leading-relaxed text-[#58584F]">
              {description}
            </p>

            {/* Clean Inline Direct Contact Row */}
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
              {baseWhatsAppUrl && (
                <a
                  href={baseWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-semibold text-[#090909] hover:text-[#C41E45] transition-colors"
                >
                  <MessageCircle className="h-4 w-4 text-[#090909]" aria-hidden="true" />
                  <span>WhatsApp us</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#58584F]" aria-hidden="true" />
                </a>
              )}

              <a
                href={`mailto:${BRAND.email}`}
                className="inline-flex items-center gap-2 font-semibold text-[#090909] hover:text-[#C41E45] transition-colors break-all"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#C41E45]" aria-hidden="true" />
                <span>{BRAND.email}</span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#58584F]" aria-hidden="true" />
              </a>
            </div>

            {showSocialRow && (
              <div className="mt-7 pt-6 border-t border-black/10 flex flex-wrap items-center gap-2.5">
                {[
                  { label: 'YouTube', href: BRAND.socials.youtube, icon: Youtube },
                  { label: 'Instagram', href: BRAND.socials.instagram, icon: Instagram },
                  { label: 'LinkedIn', href: BRAND.socials.linkedin, icon: Linkedin },
                ].map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 border border-black/12 bg-white px-3.5 py-2 text-xs font-semibold text-[#090909] hover:border-[#C41E45]/50 hover:text-[#C41E45] transition-colors"
                    >
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{social.label}</span>
                      <ArrowUpRight className="h-3 w-3 opacity-65" aria-hidden="true" />
                    </a>
                  );
                })}
              </div>
            )}
          </Reveal>

          {/* Right Sharp-Edged White Card with Coral-Pink Offset Shadow Block */}
          {immediate ? (
            <Reveal immediate delay={0.12} className="lg:col-span-7">
              {formCardContent}
            </Reveal>
          ) : (
            <ScrollCard className="lg:col-span-7" exitStart={0.8} exitEnd={1}>
              {formCardContent}
            </ScrollCard>
          )}
        </div>
      </div>
    </section>
  );
}
