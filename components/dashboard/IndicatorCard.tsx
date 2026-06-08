'use client';

import { ArrowDown, ArrowRight, ArrowUp } from 'lucide-react';
import type { Indicator } from '@/types';
import { formatDateTime, formatNumber } from '@/lib/utils/format';

const directionStyles: Record<Indicator['direction'], string> = {
  up: 'text-[#16A34A]',
  down: 'text-[#DC2626]',
  neutral: 'text-gray-500',
};

const DirectionIcon = { up: ArrowUp, down: ArrowDown, neutral: ArrowRight };

export function IndicatorCard({ indicator, onClick }: { indicator: Indicator; onClick?: () => void }) {
  const Icon = DirectionIcon[indicator.direction];
  const colorClass = directionStyles[indicator.direction];

  return (
    <button
      onClick={onClick}
      className="flex flex-col gap-1 rounded-lg border border-gray-200 bg-white p-4 text-left shadow-sm transition hover:shadow-md dark:border-gray-700 dark:bg-gray-800"
    >
      <span className="text-sm text-gray-500 dark:text-gray-400">{indicator.name}</span>
      <div className="flex items-baseline gap-2">
        <span className="text-2xl font-semibold">{formatNumber(indicator.value)}</span>
        <span className="text-sm text-gray-400">{indicator.unit}</span>
      </div>
      <div className={`flex items-center gap-1 text-sm ${colorClass}`}>
        <Icon size={14} />
        <span>{formatNumber(Math.abs(indicator.change))}</span>
      </div>
      <span className="mt-1 text-xs text-gray-400">갱신: {formatDateTime(indicator.updatedAt)}</span>
    </button>
  );
}
