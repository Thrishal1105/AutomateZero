'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  Instagram,
  Linkedin,
  Mail,
  Send,
  Youtube,
} from 'lucide-react';
import { BRAND, type ServiceId } from '@/data/siteContent';
import { useUIState } from '@/context/UIStateContext';
import {
  HighlightWipe,
  Reveal,
  ScrollCard,
  SectionBadge,
} from './ui/ScrollMotion';

import {
  detectProviderTypo,
  isKnownValidProviderDomain,
  normalizeAndValidateEmailSyntax,
} from '@/lib/emailValidation';

const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';
const EMAIL_DOMAIN_VALIDATION_ENDPOINT = '/api/validate-email-domain';

const SERVICE_OPTIONS = [
  'Website Development',
  'Website Redesign',
  'E-commerce Website',
  'Digital Marketing',
  'Business Solutions',
  'AI & Automation',
  'Other',
] as const;

const PRESELECT_SERVICE_MAP: Record<ServiceId, (typeof SERVICE_OPTIONS)[number]> = {
  'web-development': 'Website Development',
  'business-solutions': 'Business Solutions',
  'digital-marketing': 'Digital Marketing',
  'ai-automation': 'AI & Automation',
};

interface FormValues {
  name: string;
  email: string;
  company: string;
  service: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;
type SubmitState = 'idle' | 'checking' | 'submitting' | 'submitted' | 'error';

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

function getEmailTypoSuggestion(email: string): string | null {
  const syntax = normalizeAndValidateEmailSyntax(email);
  if (!syntax.ok) return null;
  const typo = detectProviderTypo(syntax.domain);
  return typo ? `${syntax.local}@${typo.suggestedDomain}` : null;
}

export function ContactFormSection({
  id = 'contact-form',
  badgeLabel = "Let's Talk",
  headlineTop = "Let's discuss",
  headlineHighlight = 'your project.',
  description = "Tell us what you'd like to build.",
  headingLevel = 'h2',
  sectionClassName = 'scroll-mt-20 bg-[#f4f4ec] py-20 sm:py-28 border-t border-black/[0.08] overflow-x-clip',
  showSocialRow = false,
  immediate = false,
}: ContactFormSectionProps) {
  const { preselectedService, setPreselectedService } = useUIState();
  const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY?.trim() ?? '';

  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    company: '',
    service: '',
    message: '',
  });
  const [botcheck, setBotcheck] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitState, setSubmitState] = useState<SubmitState>('idle');
  const [submitErrorMsg, setSubmitErrorMsg] = useState('');

  const submittingRef = useRef(false);
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const companyRef = useRef<HTMLInputElement>(null);
  const serviceRef = useRef<HTMLSelectElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  // Sync service preselection when user arrives via a Services section CTA
  useEffect(() => {
    if (!preselectedService) return;
    const mapped = PRESELECT_SERVICE_MAP[preselectedService];
    const rafId = window.requestAnimationFrame(() => {
      if (mapped) {
        setValues((prev) => ({ ...prev, service: mapped }));
        setErrors((prev) => {
          if (!prev.service) return prev;
          const next = { ...prev };
          delete next.service;
          return next;
        });
      }
      setPreselectedService('');
    });
    return () => window.cancelAnimationFrame(rafId);
  }, [preselectedService, setPreselectedService]);

  const emailTypoSuggestion = getEmailTypoSuggestion(values.email);

  const validate = (draft: FormValues): FormErrors => {
    const next: FormErrors = {};
    if (!draft.name.trim()) {
      next.name = 'Please enter your name.';
    }
    const syntax = normalizeAndValidateEmailSyntax(draft.email);
    if (!syntax.ok) {
      next.email = syntax.error;
    } else if (detectProviderTypo(syntax.domain)) {
      next.email = 'Please check for a typo in your email domain.';
    }
    if (!draft.company.trim()) {
      next.company = 'Please enter your company or business name.';
    }
    if (!draft.service.trim()) {
      next.service = 'Please select a service.';
    }
    if (!draft.message.trim()) {
      next.message = 'Please share your project details.';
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
    if (submitState === 'error' || submitState === 'submitted') {
      setSubmitState('idle');
      setSubmitErrorMsg('');
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submittingRef.current) return;

    const validationErrors = validate(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      if (validationErrors.name) nameRef.current?.focus();
      else if (validationErrors.email) emailRef.current?.focus();
      else if (validationErrors.company) companyRef.current?.focus();
      else if (validationErrors.service) serviceRef.current?.focus();
      else if (validationErrors.message) messageRef.current?.focus();
      return;
    }

    const syntax = normalizeAndValidateEmailSyntax(values.email);
    if (!syntax.ok) {
      setErrors((prev) => ({ ...prev, email: syntax.error }));
      emailRef.current?.focus();
      return;
    }

    const normalizedEmail = syntax.normalizedEmail;
    if (normalizedEmail !== values.email) {
      setValues((prev) => ({ ...prev, email: normalizedEmail }));
    }

    submittingRef.current = true;
    setSubmitErrorMsg('');

    let shouldBlockSubmit = false;
    // Skip external DNS for known correct provider domains (e.g. gmail.com, outlook.com).
    if (!isKnownValidProviderDomain(syntax.domain)) {
      setSubmitState('checking');
      try {
        // Server-side DNS check receives ONLY the normalized domain (never the full email address).
        const dnsResponse = await fetch(EMAIL_DOMAIN_VALIDATION_ENDPOINT, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({ domain: syntax.domain }),
        });

        let dnsData: {
          status?: 'valid' | 'invalid' | 'temp_error';
          message?: string;
        } | null = null;
        try {
          dnsData = (await dnsResponse.json()) as {
            status?: 'valid' | 'invalid' | 'temp_error';
            message?: string;
          };
        } catch {
          dnsData = null;
        }

        // Reject ONLY confirmed nonexistent or non-mail-capable domains.
        // Temporary DNS errors (503, 429, timeouts, network/unexpected responses) fail open
        // so legitimate enquiries are never blocked when DNS is unavailable.
        if (dnsResponse.ok && dnsData?.status === 'invalid') {
          shouldBlockSubmit = true;
          setSubmitState('idle');
          setErrors((prev) => ({
            ...prev,
            email:
              dnsData?.message ||
              'This email domain does not appear to accept email. Please double-check your address.',
          }));
          emailRef.current?.focus();
        }
      } catch {
        // Network/timeout failure calling DNS check endpoint: fail open and continue submission.
      } finally {
        if (shouldBlockSubmit || !accessKey) {
          submittingRef.current = false;
        }
      }
    } else if (!accessKey) {
      submittingRef.current = false;
    }

    if (shouldBlockSubmit) {
      return;
    }

    if (!accessKey) {
      setSubmitState('error');
      setSubmitErrorMsg(
        `The contact form is not configured right now. Please email us directly at ${BRAND.email}.`
      );
      return;
    }

    setSubmitState('submitting');

    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: accessKey,
          name: values.name.trim(),
          email: normalizedEmail,
          company: values.company.trim(),
          service: values.service,
          message: values.message.trim(),
          subject: 'New AutomateZero Enquiry',
          from_name: 'AutomateZero Website',
          replyto: normalizedEmail,
          botcheck,
        }),
      });

      let data: { success?: boolean; message?: string } | null = null;
      try {
        data = (await response.json()) as { success?: boolean; message?: string };
      } catch {
        data = null;
      }

      if (response.status === 429) {
        setSubmitState('error');
        setSubmitErrorMsg(
          'Too many enquiries were sent recently. Please wait a moment and try again.'
        );
        return;
      }

      if (!response.ok || !data?.success) {
        const message =
          data?.message && /limit|quota|rate/i.test(data.message)
            ? 'Monthly enquiry limit reached. Please try again later or email us directly.'
            : data?.message ||
              `We could not send your message right now. Please try again or email us at ${BRAND.email}.`;
        setSubmitState('error');
        setSubmitErrorMsg(message);
        return;
      }

      setSubmitState('submitted');
      setValues({
        name: '',
        email: '',
        company: '',
        service: '',
        message: '',
      });
      setBotcheck(false);
    } catch {
      setSubmitState('error');
      setSubmitErrorMsg(
        `Network error while sending your message. Please check your connection and try again.`
      );
    } finally {
      submittingRef.current = false;
    }
  };

  const inputClass = (hasError?: boolean) =>
    `w-full rounded-none border bg-[#f4f4ec] px-3.5 py-3 text-sm text-[#090909] placeholder:text-[#66665E] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C41E45] ${
      hasError
        ? 'border-[#C41E45] focus:border-[#C41E45] bg-white'
        : 'border-black/15 hover:border-black/30 focus:border-[#090909] focus:bg-white'
    }`;

  const HeadingTag = headingLevel;

  const formCardContent = (
    <div className="relative pr-2.5 pb-2.5 sm:pr-3.5 sm:pb-3.5">
      {/* Coral-Rose Offset Drop Layer */}
      <div
        aria-hidden="true"
        className="absolute inset-0 top-2.5 left-2.5 sm:top-3.5 sm:left-3.5 bg-gradient-to-br from-[#FF9B7D] via-[#FF849B] to-[#FF95AA]"
      />

      {/* Crisp White Form Container */}
      <div className="relative border border-black/12 bg-white p-6 sm:p-9 lg:p-11 shadow-[0_24px_60px_-30px_rgba(9,9,9,0.16)]">
        <form
          onSubmit={handleSubmit}
          noValidate
          className="space-y-4 sm:space-y-5"
        >
          {/* Hidden honeypot field for basic spam protection */}
          <input
            type="checkbox"
            name="botcheck"
            tabIndex={-1}
            aria-hidden="true"
            autoComplete="off"
            checked={botcheck}
            onChange={(e) => setBotcheck(e.target.checked)}
            className="hidden"
          />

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
                aria-describedby={
                  [
                    errors.email ? `${id}-email-error` : '',
                    emailTypoSuggestion ? `${id}-email-typo` : '',
                  ]
                    .filter(Boolean)
                    .join(' ') || undefined
                }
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
              {emailTypoSuggestion && (
                <p
                  id={`${id}-email-typo`}
                  className="mt-1.5 text-xs text-[#58584F]"
                >
                  Did you mean{' '}
                  <button
                    type="button"
                    onClick={() => handleChange('email', emailTypoSuggestion)}
                    className="font-semibold text-[#C41E45] underline underline-offset-2 cursor-pointer"
                  >
                    {emailTypoSuggestion}
                  </button>
                  ?
                </p>
              )}
            </div>
          </div>

          {/* Row 2: Company / Business (Required) */}
          <div>
            <label
              htmlFor={`${id}-company`}
              className="mb-1.5 block text-xs sm:text-[13px] font-semibold text-[#090909]"
            >
              Company / Business
            </label>
            <input
              ref={companyRef}
              id={`${id}-company`}
              name="company"
              type="text"
              autoComplete="organization"
              required
              value={values.company}
              onChange={(e) => handleChange('company', e.target.value)}
              placeholder="Your company or business name"
              aria-invalid={Boolean(errors.company)}
              aria-describedby={errors.company ? `${id}-company-error` : undefined}
              className={inputClass(Boolean(errors.company))}
            />
            {errors.company && (
              <p
                id={`${id}-company-error`}
                className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#C41E45]"
              >
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{errors.company}</span>
              </p>
            )}
          </div>

          {/* Row 3: What are you looking for? (Single-select Dropdown) */}
          <div>
            <label
              htmlFor={`${id}-service`}
              className="mb-1.5 block text-xs sm:text-[13px] font-semibold text-[#090909]"
            >
              What are you looking for?
            </label>
            <div className="relative">
              <select
                ref={serviceRef}
                id={`${id}-service`}
                name="service"
                required
                value={values.service}
                onChange={(e) => handleChange('service', e.target.value)}
                aria-invalid={Boolean(errors.service)}
                aria-describedby={errors.service ? `${id}-service-error` : undefined}
                className={`${inputClass(Boolean(errors.service))} appearance-none pr-10 cursor-pointer ${
                  !values.service ? 'text-[#66665E]' : 'text-[#090909]'
                }`}
              >
                <option value="" disabled>
                  Select a service
                </option>
                {SERVICE_OPTIONS.map((option) => (
                  <option key={option} value={option} className="text-[#090909]">
                    {option}
                  </option>
                ))}
              </select>
              <ChevronDown
                aria-hidden="true"
                className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#58584F]"
              />
            </div>
            {errors.service && (
              <p
                id={`${id}-service-error`}
                className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#C41E45]"
              >
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{errors.service}</span>
              </p>
            )}
          </div>

          {/* Row 4: Project details */}
          <div>
            <label
              htmlFor={`${id}-message`}
              className="mb-1.5 block text-xs sm:text-[13px] font-semibold text-[#090909]"
            >
              Project details
            </label>
            <textarea
              ref={messageRef}
              id={`${id}-message`}
              name="message"
              rows={4}
              required
              value={values.message}
              onChange={(e) => handleChange('message', e.target.value)}
              placeholder="Share a quick summary of your goals, scope, or timeline..."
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

          {/* Inline Success Feedback */}
          {submitState === 'submitted' && (
            <div
              role="status"
              className="flex items-start gap-2.5 border border-emerald-700/25 bg-emerald-50 p-3.5 text-xs sm:text-sm font-medium text-emerald-900"
            >
              <CheckCircle2
                className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700"
                aria-hidden="true"
              />
              <p>Thank you! Your message has been submitted.</p>
            </div>
          )}

          {/* Inline Error Feedback */}
          {submitState === 'error' && (
            <div
              role="alert"
              className="flex items-start gap-2.5 border border-[#C41E45]/40 bg-[#C41E45]/8 p-3.5 text-xs sm:text-sm text-[#C41E45]"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <p>{submitErrorMsg}</p>
            </div>
          )}

          {/* Full-Width Sharp Black Submit Button with smooth 300ms brand gradient hover */}
          <button
            type="submit"
            disabled={submitState === 'checking' || submitState === 'submitting'}
            className="group relative w-full overflow-hidden bg-[#090909] active:scale-[0.995] text-white hover:text-[#090909] disabled:hover:text-white text-sm font-semibold py-3.5 sm:py-4 px-6 transition-colors duration-300 ease-in-out flex items-center justify-center gap-2.5 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C41E45]"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#FF9B7D] to-[#FF879B] opacity-0 transition-opacity duration-300 ease-in-out group-hover:opacity-100 group-disabled:opacity-0"
            />
            <span className="relative z-10">
              {submitState === 'checking'
                ? 'Checking email...'
                : submitState === 'submitting'
                  ? 'Sending...'
                  : 'Send Message'}
            </span>
            <Send className="relative z-10 h-4 w-4" aria-hidden="true" />
          </button>
        </form>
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
            <SectionBadge tone="on-paper">{badgeLabel}</SectionBadge>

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

            <p className="mt-5 max-w-md text-base sm:text-lg leading-relaxed text-[#58584F]">
              {description}
            </p>

            {/* Contact Email */}
            <div className="mt-8">
              <a
                href={`mailto:${BRAND.email}`}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#090909] hover:text-[#C41E45] transition-colors break-all"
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

          {/* Right Form Card */}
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
