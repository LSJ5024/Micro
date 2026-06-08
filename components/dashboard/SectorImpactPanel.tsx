'use client';

import type { SectorImpact } from '@/types';
import { Badge } from '@/components/ui/Badge';

function ImpactBar({ score }: { score: number }) {
  const pct = Math.min(50, (Math.abs(score) / 5) * 50);
  const isPositive = score >= 0;
  const color = isPositive ? 'bg-[#16A34A]' : 'bg-[#DC2626]';

  return (
    <div className="relative h-2 w-full rounded-full bg-gray-200 dark:bg-gray-700">
      <div className="absolute inset-y-0 left-1/2 w-px bg-gray-400 dark:bg-gray-500" />
      <div
        className={`absolute inset-y-0 rounded-full ${color}`}
        style={
          isPositive
            ? { left: '50%', width: `${pct}%` }
            : { right: '50%', width: `${pct}%` }
        }
      />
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
  const sorted = [...sectors].sort((a, b) => b.score - a.score);

  return (
    <div className="flex flex-col gap-3 rounded-lg border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-700 dark:bg-gray-800">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-semibold">섹터 영향 분석</h2>
        <div className="flex items-center gap-3 text-xs text-gray-400">
          <span className="flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-[#16A34A]" /> 긍정
          </span>
          <span className="flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-[#DC2626]" /> 부정
          </span>
        </div>
      </div>
      {sorted.map((sector) => (
        <button
          key={sector.sectorId}
          onClick={() => onSelect?.(sector.sectorId)}
          className="grid grid-cols-[1fr_2fr_3rem] items-center gap-3 text-left"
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
          <span className={`text-right text-sm font-medium tabular-nums ${sector.score >= 0 ? 'text-[#16A34A]' : 'text-[#DC2626]'}`}>
            {sector.score > 0 ? '+' : ''}
            {sector.score.toFixed(1)}
          </span>
        </button>
      ))}
    </div>
  );
}
