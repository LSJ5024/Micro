'use client';

import type { SectorImpact } from '@/types';
import { Badge } from '@/components/ui/Badge';

function ImpactBar({ score }: { score: number }) {
  const pct = Math.min(100, (Math.abs(score) / 5) * 100);
  const color = score >= 0 ? 'bg-[#16A34A]' : 'bg-[#DC2626]';

  return (
    <div className="h-2 w-full rounded-full bg-gray-200 dark:bg-gray-700">
      <div className={`h-2 rounded-full ${color}`} style={{ width: `${pct}%` }} />
    </div>
  );
}

export function SectorImpactPanel({
  sectors,
  onSelect,
}: {
  sectors: SectorImpact[];
  onSelect?: (sectorId: string) => void;
}) {
  return (
    <div className="flex flex-col gap-3 rounded-lg border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-700 dark:bg-gray-800">
      <h2 className="text-base font-semibold">섹터 영향 분석</h2>
      {sectors.map((sector) => (
        <button
          key={sector.sectorId}
          onClick={() => onSelect?.(sector.sectorId)}
          className="grid grid-cols-[1fr_2fr_auto] items-center gap-3 text-left"
        >
          <span className="flex flex-col gap-1 text-sm">
            {sector.sectorName}
            {sector.keyDrivers.length > 0 && (
              <span className="flex flex-wrap gap-1">
                {sector.keyDrivers.map((driver) => (
                  <Badge key={driver} variant={sector.direction === 'negative' ? 'negative' : 'positive'}>
                    {driver}
                  </Badge>
                ))}
              </span>
            )}
          </span>
          <ImpactBar score={sector.score} />
          <span className={`text-sm font-medium ${sector.score >= 0 ? 'text-[#16A34A]' : 'text-[#DC2626]'}`}>
            {sector.score > 0 ? '+' : ''}
            {sector.score.toFixed(1)}
          </span>
        </button>
      ))}
    </div>
  );
}
