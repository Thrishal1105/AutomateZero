import { Resolver } from 'node:dns/promises';
import { isKnownValidProviderDomain, isValidDomainName } from './emailValidation';

export interface MxRecordLike {
  exchange: string;
  priority: number;
}

export interface DnsAdapter {
  resolveMx(domain: string): Promise<MxRecordLike[]>;
  resolve4(domain: string): Promise<string[]>;
  resolve6(domain: string): Promise<string[]>;
}

export type DomainDnsStatus = 'valid' | 'invalid' | 'temp_error';

export interface DomainDnsResult {
  status: DomainDnsStatus;
  reason:
    | 'mx'
    | 'implicit_mx'
    | 'known_provider'
    | 'invalid_domain'
    | 'null_mx'
    | 'not_found'
    | 'no_mail_records'
    | 'dns_timeout'
    | 'dns_error';
  message?: string;
  cached?: boolean;
}

const DEFAULT_TIMEOUT_MS = 3000;
const DEFINITIVE_NOT_FOUND_CODES = new Set(['ENOTFOUND']);
const NO_DATA_CODES = new Set(['ENODATA']);

function getErrorCode(err: unknown): string {
  if (err && typeof err === 'object' && 'code' in err && typeof err.code === 'string') {
    return err.code;
  }
  return 'UNKNOWN';
}

function withTimeout<T>(promise: Promise<T>, timeoutMs: number): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const timer = setTimeout(() => {
      const err = new Error('DNS lookup timed out') as Error & { code?: string };
      err.code = 'ETIMEOUT';
      reject(err);
    }, timeoutMs);

    promise.then(
      (value) => {
        clearTimeout(timer);
        resolve(value);
      },
      (error) => {
        clearTimeout(timer);
        reject(error);
      }
    );
  });
}

export function createNodeDnsAdapter(): DnsAdapter {
  const resolver = new Resolver();
  return {
    resolveMx: (domain) => resolver.resolveMx(domain),
    resolve4: (domain) => resolver.resolve4(domain),
    resolve6: (domain) => resolver.resolve6(domain),
  };
}

/**
 * Checks whether a single email domain is mail-capable using DNS:
 * - Rejects null MX (RFC 7505) and nonexistent / non-mail-capable domains.
 * - Accepts valid MX records.
 * - Falls back to implicit MX (A/AAAA records per RFC 5321) when MX returns ENODATA / empty list.
 * - Distinguishes temporary DNS errors/timeouts from invalid domains.
 */
export async function checkEmailDomainDns(
  rawDomain: string,
  adapter: DnsAdapter,
  timeoutMs = DEFAULT_TIMEOUT_MS
): Promise<DomainDnsResult> {
  const domain = rawDomain.trim().toLowerCase();
  if (!isValidDomainName(domain)) {
    return {
      status: 'invalid',
      reason: 'invalid_domain',
      message: 'Please enter a valid email domain.',
    };
  }

  // Known correct major provider domains do not need external DNS resolution.
  if (isKnownValidProviderDomain(domain)) {
    return { status: 'valid', reason: 'known_provider' };
  }

  let mxRecords: MxRecordLike[] | null = null;
  let mxErrorCode: string | null = null;

  try {
    mxRecords = await withTimeout(adapter.resolveMx(domain), timeoutMs);
  } catch (err) {
    mxErrorCode = getErrorCode(err);
  }

  if (mxRecords && mxRecords.length > 0) {
    // RFC 7505 Null MX: single or all records pointing to "." or empty exchange
    const hasUsableMx = mxRecords.some((rec) => {
      const ex = (rec.exchange ?? '').trim();
      return ex.length > 0 && ex !== '.';
    });

    if (!hasUsableMx) {
      return {
        status: 'invalid',
        reason: 'null_mx',
        message: 'This email domain does not accept email.',
      };
    }

    return { status: 'valid', reason: 'mx' };
  }

  if (mxErrorCode && DEFINITIVE_NOT_FOUND_CODES.has(mxErrorCode)) {
    return {
      status: 'invalid',
      reason: 'not_found',
      message: 'This email domain could not be found. Please check for typos.',
    };
  }

  // If MX lookup failed with a temporary/network/server error (not ENODATA), report retryable temp_error.
  if (mxErrorCode && !NO_DATA_CODES.has(mxErrorCode)) {
    const isTimeout = mxErrorCode === 'ETIMEOUT' || mxErrorCode === 'TIMEOUT';
    console.warn('[email-dns] temporary MX lookup failure', { domain, code: mxErrorCode });
    return {
      status: 'temp_error',
      reason: isTimeout ? 'dns_timeout' : 'dns_error',
      message: 'We could not verify this email domain right now. Please try again in a moment.',
    };
  }

  // Implicit MX fallback (RFC 5321): MX returned empty list or ENODATA, so check A / AAAA records.
  const [aResult, aaaaResult] = await Promise.allSettled([
    withTimeout(adapter.resolve4(domain), timeoutMs),
    withTimeout(adapter.resolve6(domain), timeoutMs),
  ]);

  const hasA = aResult.status === 'fulfilled' && aResult.value.length > 0;
  const hasAAAA = aaaaResult.status === 'fulfilled' && aaaaResult.value.length > 0;

  if (hasA || hasAAAA) {
    return { status: 'valid', reason: 'implicit_mx' };
  }

  const aCode = aResult.status === 'rejected' ? getErrorCode(aResult.reason) : null;
  const aaaaCode = aaaaResult.status === 'rejected' ? getErrorCode(aaaaResult.reason) : null;

  const isTempFailure = (code: string | null) =>
    Boolean(code && !DEFINITIVE_NOT_FOUND_CODES.has(code) && !NO_DATA_CODES.has(code));

  if (isTempFailure(aCode) || isTempFailure(aaaaCode)) {
    const isTimeout =
      aCode === 'ETIMEOUT' ||
      aaaaCode === 'ETIMEOUT' ||
      aCode === 'TIMEOUT' ||
      aaaaCode === 'TIMEOUT';
    console.warn('[email-dns] temporary A/AAAA lookup failure', {
      domain,
      aCode,
      aaaaCode,
    });
    return {
      status: 'temp_error',
      reason: isTimeout ? 'dns_timeout' : 'dns_error',
      message: 'We could not verify this email domain right now. Please try again in a moment.',
    };
  }

  if (aCode === 'ENOTFOUND' && aaaaCode === 'ENOTFOUND') {
    return {
      status: 'invalid',
      reason: 'not_found',
      message: 'This email domain could not be found. Please check for typos.',
    };
  }

  return {
    status: 'invalid',
    reason: 'no_mail_records',
    message: 'This email domain does not appear to accept email. Please double-check your address.',
  };
}
