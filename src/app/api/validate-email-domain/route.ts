import { NextRequest, NextResponse } from 'next/server';
import { MAX_DOMAIN_LENGTH, isValidDomainName } from '@/lib/emailValidation';
import {
  checkEmailDomainDns,
  createNodeDnsAdapter,
  type DomainDnsResult,
} from '@/lib/emailDomainDns';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const VALID_CACHE_TTL_MS = 10 * 60 * 1000; // 10 minutes
const INVALID_CACHE_TTL_MS = 5 * 60 * 1000; // 5 minutes
const MAX_CACHE_ENTRIES = 500;

const RATE_LIMIT_WINDOW_MS = 60 * 1000; // 1 minute
const RATE_LIMIT_MAX_REQUESTS = 30;
const MAX_RATE_LIMIT_ENTRIES = 1000;

interface CacheEntry {
  result: DomainDnsResult;
  expiresAt: number;
}

interface RateEntry {
  count: number;
  resetAt: number;
}

const domainCache = new Map<string, CacheEntry>();
const rateLimitMap = new Map<string, RateEntry>();

function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) {
    const first = forwarded.split(',')[0]?.trim();
    if (first) return first;
  }
  return request.headers.get('x-real-ip')?.trim() || 'unknown';
}

function checkRateLimit(ip: string, now: number): boolean {
  const existing = rateLimitMap.get(ip);
  if (!existing || existing.resetAt <= now) {
    if (rateLimitMap.size >= MAX_RATE_LIMIT_ENTRIES) {
      const oldestKey = rateLimitMap.keys().next().value;
      if (oldestKey) rateLimitMap.delete(oldestKey);
    }
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return true;
  }

  if (existing.count >= RATE_LIMIT_MAX_REQUESTS) {
    return false;
  }

  existing.count += 1;
  return true;
}

function getCached(domain: string, now: number): DomainDnsResult | null {
  const entry = domainCache.get(domain);
  if (!entry) return null;
  if (entry.expiresAt <= now) {
    domainCache.delete(domain);
    return null;
  }
  return { ...entry.result, cached: true };
}

function setCached(domain: string, result: DomainDnsResult, now: number): void {
  // Never cache temporary DNS failures.
  if (result.status === 'temp_error') return;

  if (domainCache.size >= MAX_CACHE_ENTRIES) {
    const oldestKey = domainCache.keys().next().value;
    if (oldestKey) domainCache.delete(oldestKey);
  }

  const ttl = result.status === 'valid' ? VALID_CACHE_TTL_MS : INVALID_CACHE_TTL_MS;
  domainCache.set(domain, { result, expiresAt: now + ttl });
}

export async function POST(request: NextRequest) {
  const now = Date.now();
  const ip = getClientIp(request);

  if (!checkRateLimit(ip, now)) {
    return NextResponse.json(
      {
        status: 'temp_error',
        reason: 'rate_limited',
        message: 'Too many email checks right now. Please wait a moment and try again.',
      },
      {
        status: 429,
        headers: { 'Cache-Control': 'no-store' },
      }
    );
  }

  let body: unknown;
  try {
    const rawText = await request.text();
    if (rawText.length > 1024) {
      return NextResponse.json(
        {
          status: 'invalid',
          reason: 'invalid_domain',
          message: 'Please enter a valid email domain.',
        },
        { status: 400, headers: { 'Cache-Control': 'no-store' } }
      );
    }
    body = JSON.parse(rawText);
  } catch {
    return NextResponse.json(
      {
        status: 'invalid',
        reason: 'invalid_domain',
        message: 'Please enter a valid email domain.',
      },
      { status: 400, headers: { 'Cache-Control': 'no-store' } }
    );
  }

  const rawDomain =
    body && typeof body === 'object' && 'domain' in body && typeof body.domain === 'string'
      ? body.domain
      : '';

  const domain = rawDomain.trim().toLowerCase();

  // Accept ONLY a valid domain name (never a full email address).
  if (!domain || domain.length > MAX_DOMAIN_LENGTH || !isValidDomainName(domain)) {
    return NextResponse.json(
      {
        status: 'invalid',
        reason: 'invalid_domain',
        message: 'Please enter a valid email domain.',
      },
      { status: 400, headers: { 'Cache-Control': 'no-store' } }
    );
  }

  const cached = getCached(domain, now);
  if (cached) {
    return NextResponse.json(cached, {
      status: 200,
      headers: { 'Cache-Control': 'private, max-age=60' },
    });
  }

  const adapter = createNodeDnsAdapter();
  const result = await checkEmailDomainDns(domain, adapter);

  if (result.status === 'temp_error') {
    return NextResponse.json(result, {
      status: 503,
      headers: { 'Cache-Control': 'no-store' },
    });
  }

  setCached(domain, result, now);

  return NextResponse.json(result, {
    status: 200,
    headers: { 'Cache-Control': 'private, max-age=60' },
  });
}
