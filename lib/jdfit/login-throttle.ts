import type { RateLimitResult } from '../rag/types';

type Check = (key: string, max: number, seconds: number) => Promise<RateLimitResult>;

function requireResult(result: RateLimitResult): RateLimitResult {
  if (!result || typeof result.allowed !== 'boolean' ||
      !Number.isFinite(result.request_count) || result.request_count < 0 ||
      !Number.isFinite(result.retry_after) || result.retry_after < 0) {
    throw new Error('Admin rate limiter unavailable');
  }
  return result;
}

/** Separate buckets for admin login; global cap also bounds database key creation. */
export async function checkAdminLoginBuckets(
  clientIp: string,
  hash: (identifier: string) => string,
  check: Check,
): Promise<RateLimitResult> {
  const global = requireResult(await check(hash('jdfit-admin:global'), 30, 900));
  if (!global.allowed) return global;
  return requireResult(await check(hash(`jdfit-admin:ip:${clientIp}`), 5, 900));
}
