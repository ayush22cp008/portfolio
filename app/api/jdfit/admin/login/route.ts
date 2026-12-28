// app/api/jdfit/admin/login/route.ts

import { NextResponse, NextRequest } from 'next/server.js';
import { checkAdminLoginRateLimits } from '../../../../../lib/rag/rate-limit.ts';
import { verifyCredentials, createSessionToken } from '../../../../../lib/jdfit/admin.ts';

interface LoginRequestBody {
  username?: string;
  password?: string;
}

export async function POST(request: NextRequest) {
  // Vercel overwrites x-forwarded-for; use its Vercel-specific header first.
  // Non-Vercel environments share a conservative bucket rather than trust spoofable headers.
  const ip = process.env.VERCEL === '1'
    ? (request.headers.get('x-vercel-forwarded-for') || request.headers.get('x-forwarded-for') || 'unknown').split(',')[0].trim()
    : 'local';
  try {
    const result = await checkAdminLoginRateLimits(ip);
    if (!result.allowed) {
      return NextResponse.json({ error: 'Too many login attempts. Try again later.' }, {
        status: 429, headers: { 'Retry-After': String(Math.max(1, result.retry_after)) },
      });
    }
  } catch {
    return NextResponse.json({ error: 'Login temporarily unavailable' }, { status: 503 });
  }
  let body: LoginRequestBody;
  try {
    body = (await request.json()) as LoginRequestBody;
  } catch {
    return NextResponse.json({ error: 'Malformed JSON' }, { status: 400 });
  }

  const { username, password } = body ?? {};
  if (typeof username !== 'string' || typeof password !== 'string' || !username || !password || username.length > 256 || password.length > 1024) {
    return NextResponse.json({ error: 'Missing credentials' }, { status: 400 });
  }

  if (!verifyCredentials(username, password)) {
    return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
  }

  const token = createSessionToken();
  const response = NextResponse.json({ success: true });
  response.cookies.set('jdfit_admin_token', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 8 * 60 * 60,
    path: '/',
  });
  return response;
}
