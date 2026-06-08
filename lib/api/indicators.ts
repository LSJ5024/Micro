import type { Indicator } from '@/types';
import type { IndicatorMeta } from '@/config/indicator-sources';
import { fetchEcosStatSearch } from './ecos';
import { fetchKosisData } from './kosis';
import { directionFromChange } from '@/lib/utils/format';

function dateRangeFor(cycle: 'D' | 'M' | 'Q' | 'A' | 'Y') {
  const now = new Date();
  const fmt = (d: Date) => {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    if (cycle === 'D') return `${y}${m}${day}`;
    if (cycle === 'M') return `${y}${m}`;
    if (cycle === 'Q') return `${y}Q${Math.floor(d.getMonth() / 3) + 1}`;
    return `${y}`;
  };

  const start = new Date(now);
  if (cycle === 'D') start.setDate(start.getDate() - 30);
  else if (cycle === 'M') start.setMonth(start.getMonth() - 6);
  else if (cycle === 'Q') start.setMonth(start.getMonth() - 12);
  else start.setFullYear(start.getFullYear() - 5);

  return { startTime: fmt(start), endTime: fmt(now) };
}

export async function fetchLatestIndicator(meta: IndicatorMeta): Promise<Indicator | null> {
  const src = meta.dataSource;

  let points: { date: string; value: number }[] = [];

  if (src.provider === 'ecos') {
    const { startTime, endTime } = dateRangeFor(src.cycle);
    const rows = await fetchEcosStatSearch({
      statCode: src.statCode,
      cycle: src.cycle,
      startTime,
      endTime,
      itemCode1: src.itemCode1,
    });
    points = rows
      .map((r) => ({ date: r.TIME, value: Number(r.DATA_VALUE) }))
      .filter((p) => !Number.isNaN(p.value));
  } else {
    const now = new Date();
    const fmt = (d: Date) =>
      src.prdSe === 'Y'
        ? `${d.getFullYear()}`
        : src.prdSe === 'Q'
          ? `${d.getFullYear()}Q${Math.floor(d.getMonth() / 3) + 1}`
          : `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}`;
    const start = new Date(now);
    start.setMonth(start.getMonth() - 6);

    const rows = await fetchKosisData({
      orgId: src.orgId,
      tblId: src.tblId,
      itmId: src.itmId,
      objL1: src.objL1,
      prdSe: src.prdSe,
      startPrdDe: fmt(start),
      endPrdDe: fmt(now),
    });
    points = rows
      .map((r) => ({ date: r.PRD_DE, value: Number(r.DT) }))
      .filter((p) => !Number.isNaN(p.value));
  }

  if (points.length === 0) return null;

  points.sort((a, b) => a.date.localeCompare(b.date));
  const latest = points[points.length - 1];
  const previous = points.length > 1 ? points[points.length - 2] : latest;

  const change = latest.value - previous.value;
  const changePercent = previous.value !== 0 ? (change / previous.value) * 100 : 0;

  return {
    id: meta.id,
    name: meta.name,
    nameEn: meta.nameEn,
    value: latest.value,
    unit: meta.unit,
    change,
    changePercent,
    direction: directionFromChange(change),
    updatedAt: new Date().toISOString(),
    source: meta.source,
    refreshInterval: meta.refreshInterval,
  };
}
