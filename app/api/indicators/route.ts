import { NextResponse } from 'next/server';
import type { Indicator } from '@/types';
import { getCached } from '@/lib/cache/kv';

export async function GET() {
  const indicators = (await getCached<Indicator[]>('indicators:latest')) ?? [];

  return NextResponse.json({
    updatedAt: new Date().toISOString(),
    indicators,
  });
}
