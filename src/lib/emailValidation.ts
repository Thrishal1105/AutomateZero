/**
 * Pure email syntax validation, case-insensitive domain normalization,
 * and targeted provider typo detection for Gmail, Outlook, Hotmail, and Yahoo.
 *
 * Note: Neither syntax validation nor DNS checks verify mailbox ownership.
 */

export const MAX_EMAIL_LENGTH = 254;
export const MAX_LOCAL_LENGTH = 64;
export const MAX_DOMAIN_LENGTH = 253;

const LOCAL_PART_PATTERN = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+$/;
const DOMAIN_LABEL_PATTERN = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/;
const TLD_PATTERN = /^[a-z]{2,63}$/;

interface MajorProviderSpec {
  readonly name: string;
  readonly base: string;
  readonly canonicalDomain: string;
  readonly validDomains: ReadonlySet<string>;
  readonly maxBaseDistance: number;
  readonly allowPrefixFrom?: number;
}

const MAJOR_PROVIDERS: readonly MajorProviderSpec[] = [
  {
    name: 'Gmail',
    base: 'gmail',
    canonicalDomain: 'gmail.com',
    validDomains: new Set(['gmail.com', 'googlemail.com']),
    maxBaseDistance: 2,
    allowPrefixFrom: 3, // catches gma.com, gmai.com
  },
  {
    name: 'Outlook',
    base: 'outlook',
    canonicalDomain: 'outlook.com',
    validDomains: new Set([
      'outlook.com',
      'outlook.in',
      'outlook.co.uk',
      'outlook.de',
      'outlook.fr',
      'outlook.es',
      'outlook.it',
      'outlook.jp',
      'outlook.com.au',
      'outlook.com.br',
      'outlook.ca',
      'outlook.sa',
    ]),
    maxBaseDistance: 2,
    allowPrefixFrom: 4,
  },
  {
    name: 'Hotmail',
    base: 'hotmail',
    canonicalDomain: 'hotmail.com',
    validDomains: new Set([
      'hotmail.com',
      'hotmail.co.uk',
      'hotmail.in',
      'hotmail.fr',
      'hotmail.de',
      'hotmail.es',
      'hotmail.it',
      'hotmail.ca',
      'hotmail.com.au',
      'hotmail.com.br',
    ]),
    maxBaseDistance: 2,
    allowPrefixFrom: 4,
  },
  {
    name: 'Yahoo',
    base: 'yahoo',
    canonicalDomain: 'yahoo.com',
    validDomains: new Set([
      'yahoo.com',
      'yahoo.in',
      'yahoo.co.in',
      'yahoo.co.uk',
      'yahoo.fr',
      'yahoo.de',
      'yahoo.es',
      'yahoo.it',
      'yahoo.ca',
      'yahoo.com.au',
      'yahoo.com.br',
      'yahoo.co.jp',
    ]),
    maxBaseDistance: 2,
    allowPrefixFrom: 3,
  },
];

// Real independent email providers that must never be flagged as typos of the 4 above.
const REAL_SIMILAR_DOMAINS = new Set([
  'mail.com',
  'ymail.com',
  'gmx.com',
  'aol.com',
  'live.com',
  'msn.com',
  'me.com',
  'icloud.com',
  'proton.me',
  'protonmail.com',
  'zoho.com',
  'fastmail.com',
  'hey.com',
  'pm.me',
  'qq.com',
]);

// Common mistypings of ".com" (plus ".co" ONLY when paired with one of the 4 major providers above).
const COM_TLD_TYPOS = new Set([
  'co',
  'con',
  'cm',
  'cmo',
  'om',
  'comm',
  'vom',
  'xom',
  'clm',
  'cpm',
  'cim',
  'ocm',
  'comn',
  'comb',
  'comv',
]);

export interface SyntaxValidationOk {
  ok: true;
  local: string;
  domain: string;
  normalizedEmail: string;
}

export interface SyntaxValidationError {
  ok: false;
  error: string;
}

export type SyntaxValidationResult = SyntaxValidationOk | SyntaxValidationError;

/**
 * Check whether a string is a syntactically valid DNS domain name (no `@`, no spaces, no trailing dot).
 */
export function isValidDomainName(input: string): boolean {
  if (!input || input.length > MAX_DOMAIN_LENGTH) return false;
  if (input.includes('@') || /\s/.test(input)) return false;

  const labels = input.split('.');
  if (labels.length < 2) return false;

  for (const label of labels) {
    if (!DOMAIN_LABEL_PATTERN.test(label)) return false;
  }

  const tld = labels[labels.length - 1];
  return TLD_PATTERN.test(tld);
}

/**
 * Validate email syntax and normalize the domain part to lowercase.
 */
export function normalizeAndValidateEmailSyntax(rawEmail: string): SyntaxValidationResult {
  const trimmed = rawEmail.trim();
  if (!trimmed) {
    return { ok: false, error: 'Please enter your email address.' };
  }
  if (trimmed.length > MAX_EMAIL_LENGTH) {
    return { ok: false, error: 'Email address is too long.' };
  }

  const atIndex = trimmed.indexOf('@');
  if (atIndex === -1 || atIndex !== trimmed.lastIndexOf('@')) {
    return { ok: false, error: 'Please enter a valid email address.' };
  }

  const local = trimmed.slice(0, atIndex);
  const rawDomain = trimmed.slice(atIndex + 1);
  const domain = rawDomain.toLowerCase();

  if (
    !local ||
    local.length > MAX_LOCAL_LENGTH ||
    local.startsWith('.') ||
    local.endsWith('.') ||
    local.includes('..') ||
    !LOCAL_PART_PATTERN.test(local)
  ) {
    return { ok: false, error: 'Please enter a valid email address.' };
  }

  if (!isValidDomainName(domain)) {
    return { ok: false, error: 'Please enter a valid email address.' };
  }

  return {
    ok: true,
    local,
    domain,
    normalizedEmail: `${local}@${domain}`,
  };
}

/**
 * Optimal string alignment (Damerau-Levenshtein) edit distance supporting
 * insertions, deletions, substitutions, and adjacent transpositions.
 */
export function damerauLevenshtein(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  if (m === 0) return n;
  if (n === 0) return m;

  const dp: number[][] = Array.from({ length: m + 1 }, () => new Array<number>(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(
        dp[i - 1][j] + 1, // deletion
        dp[i][j - 1] + 1, // insertion
        dp[i - 1][j - 1] + cost // substitution
      );
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        dp[i][j] = Math.min(dp[i][j], dp[i - 2][j - 2] + 1); // transposition
      }
    }
  }

  return dp[m][n];
}

export interface ProviderTypoMatch {
  provider: string;
  suggestedDomain: string;
}

/**
 * Returns true for well-known legitimate email provider domains (e.g. gmail.com,
 * outlook.com, yahoo.co.in, icloud.com) so valid enquiries do not depend on
 * external DNS availability.
 */
export function isKnownValidProviderDomain(domain: string): boolean {
  const normalized = domain.trim().toLowerCase();
  if (!normalized) return false;
  if (REAL_SIMILAR_DOMAINS.has(normalized)) return true;
  for (const provider of MAJOR_PROVIDERS) {
    if (provider.validDomains.has(normalized)) return true;
  }
  return false;
}

/**
 * Detect common misspellings, missing/extra letters, transpositions, and .com TLD typos
 * specifically for Gmail, Outlook, Hotmail, and Yahoo.
 *
 * Returns null for legitimate domains (including regional provider domains and custom
 * business domains on .in, .org, .net, .co, .co.uk, etc.).
 */
export function detectProviderTypo(domain: string): ProviderTypoMatch | null {
  const normalized = domain.trim().toLowerCase();
  if (!normalized || REAL_SIMILAR_DOMAINS.has(normalized)) return null;

  for (const provider of MAJOR_PROVIDERS) {
    if (provider.validDomains.has(normalized)) return null;
  }

  const parts = normalized.split('.');
  if (parts.length !== 2) {
    // Do not reject multi-label business/regional domains like user@company.co.uk or user@yahoo.co.in.
    return null;
  }

  const [label, tld] = parts;
  const isComOrComTypo = tld === 'com' || COM_TLD_TYPOS.has(tld);
  if (!isComOrComTypo) {
    return null;
  }

  let bestMatch: { provider: MajorProviderSpec; distance: number } | null = null;

  for (const provider of MAJOR_PROVIDERS) {
    const base = provider.base;

    // 1. Exact provider base name with a mistyped TLD (e.g. gmail.co, gmail.con, yahoo.co, outlook.con)
    if (label === base && tld !== 'com') {
      return { provider: provider.name, suggestedDomain: provider.canonicalDomain };
    }

    // 2. Misspelled provider base name with .com or a .com TLD typo (e.g. gamil.com, gammil.com, gmai.com, gma.com)
    const distance = damerauLevenshtein(label, base);
    const sameInitial = label.length > 0 && label[0] === base[0];
    const isShortPrefix =
      provider.allowPrefixFrom !== undefined &&
      label.length >= provider.allowPrefixFrom &&
      label.length < base.length &&
      base.startsWith(label);

    const isTypo =
      (sameInitial && distance > 0 && distance <= provider.maxBaseDistance) ||
      (isShortPrefix && distance <= provider.maxBaseDistance) ||
      (tld === 'com' && distance === 1 && label.length >= 4);

    if (isTypo && (!bestMatch || distance < bestMatch.distance)) {
      bestMatch = { provider, distance };
    }
  }

  if (!bestMatch) return null;

  return {
    provider: bestMatch.provider.name,
    suggestedDomain: bestMatch.provider.canonicalDomain,
  };
}
