'use client';

import { useQuery } from '@tanstack/react-query';
import { Modal } from '@/components/ui/Modal';
import { TrendChart } from '@/components/dashboard/TrendChart';
import { Skeleton } from '@/components/ui/Skeleton';
import type { Indicator, TimeSeries } from '@/types';
import { formatDateTime, formatNumber, formatPercent } from '@/lib/utils/format';

async function fetchJson<T>(url: string): Promise<T> {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Failed to fetch ${url}`);
  return res.json();
}

export function IndicatorDetailModal({
  indicator,
  onClose,
}: {
  indicator: Indicator | null;
  onClose: () => void;
}) {
  const { data, isLoading } = useQuery({
    queryKey: ['indicator-history', indicator?.id],
    queryFn: () => fetchJson<TimeSeries>(`/api/indicators/${indicator!.id}/history?period=1y`),
    enabled: !!indicator,
  });

  return (
    <Modal open={!!indicator} onClose={onClose} title={indicator ? `${indicator.name} 상세` : ''}>
      {indicator && (
        <div className="flex flex-col gap-4">
          <div className="flex items-baseline gap-3">
            <span className="text-3xl font-semibold">{formatNumber(indicator.value)}</span>
            <span className="text-gray-400">{indicator.unit}</span>
            <span className={indicator.change >= 0 ? 'text-[#16A34A]' : 'text-[#DC2626]'}>
              {formatPercent(indicator.changePercent)}
            </span>
          </div>
          <p className="text-xs text-gray-400">
            출처: {indicator.source} · 갱신: {formatDateTime(indicator.updatedAt)}
          </p>

          <div>
            <h3 className="mb-2 text-sm font-medium text-gray-500 dark:text-gray-400">최근 1년 추이</h3>
            {isLoading ? <Skeleton className="h-64 w-full" /> : <TrendChart data={data?.data ?? []} />}
          </div>
        </div>
      )}
    </Modal>
  );
}
