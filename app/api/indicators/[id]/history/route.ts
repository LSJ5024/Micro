import { NextRequest, NextResponse } from 'next/server';
import type { TimeSeries } from '@/types';
import { getCached } from '@/lib/cache/kv';

export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
  const period = (req.nextUrl.searchParams.get('period') ?? '1y') as TimeSeries['period'];

  const series = await getCached<TimeSeries>(`indicators:${params.id}:history:${period}`);

  return NextResponse.json(
    series ?? { indicatorId: params.id, period, data: [] }
  );
}
