import { NextRequest, NextResponse } from 'next/server';
import type { Indicator } from '@/types';
import { INDICATOR_SOURCES } from '@/config/indicator-sources';
import { fetchLatestIndicator } from '@/lib/api/indicators';
import { computeSectorImpacts } from '@/lib/sectors';
import { setCached, TTL } from '@/lib/cache/kv';

export async function POST(req: NextRequest) {
  const secret = req.headers.get('CRON_SECRET') ?? req.headers.get('cron-secret');
  if (secret !== process.env.CRON_SECRET) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  // Hobby 플랜은 크론을 1일 1회만 허용하므로 daily 크론에서 전체 지표를 한 번에 갱신한다.
  const type = req.nextUrl.searchParams.get('type') ?? 'daily';
  const targets = type === 'all' ? INDICATOR_SOURCES : INDICATOR_SOURCES.filter((m) => m.refreshGroup === type || type === 'daily');

  const results = await Promise.allSettled(targets.map((meta) => fetchLatestIndicator(meta)));

  const indicators: Indicator[] = [];
  const failed: string[] = [];

  results.forEach((result, idx) => {
    if (result.status === 'fulfilled' && result.value) {
      indicators.push(result.value);
    } else {
      failed.push(targets[idx].id);
    }
  });

  if (indicators.length > 0) {
    await setCached('indicators:latest', indicators, TTL.cpi);

    const sectors = computeSectorImpacts(indicators);
    await setCached('sectors:latest', sectors, TTL.cpi);
  }

  return NextResponse.json({
    ok: failed.length === 0,
    type,
    refreshedCount: indicators.length,
    failed,
    refreshedAt: new Date().toISOString(),
  });
}
