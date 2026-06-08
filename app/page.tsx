'use client';

import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { IndicatorCard } from '@/components/dashboard/IndicatorCard';
import { SectorImpactPanel } from '@/components/dashboard/SectorImpactPanel';
import { CycleIndicator } from '@/components/dashboard/CycleIndicator';
import { IndicatorDetailModal } from '@/components/dashboard/IndicatorDetailModal';
import { DarkModeToggle } from '@/components/ui/DarkModeToggle';
import type { CyclePhase, Indicator, SectorImpact } from '@/types';

interface IndicatorsResponse {
  updatedAt: string;
  indicators: Indicator[];
}

interface SectorsResponse {
  cyclePhase: CyclePhase;
  sectors: SectorImpact[];
}

async function fetchJson<T>(url: string): Promise<T> {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Failed to fetch ${url}`);
  return res.json();
}

export default function Home() {
  const [selectedIndicator, setSelectedIndicator] = useState<Indicator | null>(null);

  const { data: indicatorsData } = useQuery({
    queryKey: ['indicators'],
    queryFn: () => fetchJson<IndicatorsResponse>('/api/indicators'),
  });

  const { data: sectorsData } = useQuery({
    queryKey: ['sectors'],
    queryFn: () => fetchJson<SectorsResponse>('/api/sectors'),
  });

  return (
    <main className="mx-auto flex max-w-6xl flex-col gap-6 p-4 md:p-8">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-xl font-bold">한국 거시경제 지표 대시보드</h1>
        <div className="flex items-center gap-3">
          {indicatorsData?.updatedAt && (
            <span className="text-sm text-gray-400">
              마지막 갱신: {new Date(indicatorsData.updatedAt).toLocaleTimeString('ko-KR')}
            </span>
          )}
          <DarkModeToggle />
        </div>
      </header>

      <CycleIndicator phase={sectorsData?.cyclePhase ?? 'expansion'} />

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {(indicatorsData?.indicators ?? []).map((indicator) => (
          <IndicatorCard key={indicator.id} indicator={indicator} onClick={() => setSelectedIndicator(indicator)} />
        ))}
        {!indicatorsData?.indicators?.length && (
          <p className="col-span-full text-sm text-gray-400">아직 데이터가 없습니다. 데이터 파이프라인 연동 후 표시됩니다.</p>
        )}
      </section>

      <SectorImpactPanel sectors={sectorsData?.sectors ?? []} />

      <IndicatorDetailModal indicator={selectedIndicator} onClose={() => setSelectedIndicator(null)} />
    </main>
  );
}
