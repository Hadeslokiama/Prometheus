import { NextRequest, NextResponse } from 'next/server';
import { checkHIBP } from '@/lib/hibp';
import { ratelimit } from '@/lib/ratelimit';
import { validatePrefix } from '@/lib/validate';

export async function POST(request: NextRequest) {
  try {
    const ip = request.headers.get('x-forwarded-for') ?? 'unknown';
    const { success, limit, reset } = await ratelimit.limit(ip);

    if (!success) {
      const retryAfter = reset - Math.floor(Date.now() / 1000);
      return NextResponse.json(
        { error: 'Rate limit exceeded' },
        {
          status: 429,
          headers: {
            'Retry-After': retryAfter.toString(),
            'X-RateLimit-Limit': limit.toString(),
            'X-RateLimit-Remaining': '0',
            'X-RateLimit-Reset': reset.toString(),
          },
        }
      );
    }

    const body = await request.json();
    const { prefix, suffix } = body;

    if (!prefix || typeof prefix !== 'string' || !validatePrefix(prefix)) {
      return NextResponse.json(
        { error: 'Invalid prefix: must be exactly 5 uppercase hexadecimal characters' },
        { status: 400 }
      );
    }

    if (!suffix || typeof suffix !== 'string' || !/^[A-F0-9]{35}$/.test(suffix)) {
      return NextResponse.json(
        { error: 'Invalid suffix: must be exactly 35 uppercase hexadecimal characters' },
        { status: 400 }
      );
    }

    const result = await checkHIBP(prefix, suffix);

    const response = NextResponse.json(result);
    response.headers.set('X-RateLimit-Limit', limit.toString());
    response.headers.set('X-RateLimit-Remaining', (limit - 1).toString());
    response.headers.set('X-RateLimit-Reset', reset.toString());

    return response;
  } catch (error) {
    console.error('[Password Check] Error:', error);

    return NextResponse.json(
      { error: 'Breach check unavailable - result is inconclusive' },
      { status: 503 }
    );
  }
}

export async function GET() {
  return NextResponse.json({ error: 'Method not allowed' }, { status: 405 });
}