import { NextResponse } from 'next/server';
import type { CyclePhase, SectorImpact } from '@/types';
import { getCached } from '@/lib/cache/kv';

export async function GET() {
  const sectors = (await getCached<SectorImpact[]>('sectors:latest')) ?? [];
  const cyclePhase = (await getCached<CyclePhase>('cycle:phase')) ?? 'expansion';

  return NextResponse.json({ cyclePhase, sectors });
}
