import type { Indicator, SectorImpact } from '@/types';
import { SECTOR_RULES } from '@/config/sector-rules';

export function computeSectorImpacts(indicators: Indicator[]): SectorImpact[] {
  const indicatorById = new Map(indicators.map((i) => [i.id, i]));

  return Object.entries(SECTOR_RULES).map(([sectorId, ruleSet]) => {
    let score = 0;
    const keyDrivers: string[] = [];
    const relatedIndicators = new Set<string>();
    const reasons: string[] = [];

    for (const rule of ruleSet.rules) {
      const indicator = indicatorById.get(rule.indicator);
      if (!indicator || indicator.direction !== rule.direction) continue;

      score += rule.score;
      relatedIndicators.add(rule.indicator);
      reasons.push(rule.reason);
      const arrow = rule.direction === 'up' ? '↑' : '↓';
      keyDrivers.push(`${indicator.name}${arrow}`);
    }

    score = Math.max(-5, Math.min(5, score));
    const direction: SectorImpact['direction'] = score > 0.5 ? 'positive' : score < -0.5 ? 'negative' : 'neutral';

    return {
      sectorId,
      sectorName: ruleSet.name,
      score,
      direction,
      keyDrivers,
      description: reasons.length > 0 ? reasons.join(', ') : '현재 뚜렷한 영향 요인이 없습니다.',
      relatedIndicators: Array.from(relatedIndicators),
    };
  });
}
