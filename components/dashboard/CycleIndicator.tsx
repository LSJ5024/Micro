'use client';

import type { CyclePhase } from '@/types';

const PHASES: { key: CyclePhase; label: string }[] = [
  { key: 'recovery', label: '회복기' },
  { key: 'expansion', label: '확장기' },
  { key: 'slowdown', label: '둔화기' },
  { key: 'recession', label: '침체기' },
];

export function CycleIndicator({ phase }: { phase: CyclePhase }) {
  const activeIndex = PHASES.findIndex((p) => p.key === phase);

  return (
    <div className="flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2 shadow-sm dark:border-gray-700 dark:bg-gray-800">
      <span className="text-sm text-gray-500 dark:text-gray-400">경기 사이클</span>
      <span className="font-medium">{PHASES[activeIndex]?.label}</span>
      <div className="flex gap-1">
        {PHASES.map((p, i) => (
          <span
            key={p.key}
            className={`h-2 w-2 rounded-full ${i === activeIndex ? 'bg-blue-600' : 'bg-gray-300 dark:bg-gray-600'}`}
          />
        ))}
      </div>
    </div>
  );
}
