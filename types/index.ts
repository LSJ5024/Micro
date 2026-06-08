export interface Indicator {
  id: string;
  name: string;
  nameEn: string;
  value: number;
  unit: string;
  change: number;
  changePercent: number;
  direction: 'up' | 'down' | 'neutral';
  updatedAt: string;
  source: string;
  refreshInterval: number;
}

export interface SectorImpact {
  sectorId: string;
  sectorName: string;
  score: number;
  direction: 'positive' | 'negative' | 'neutral';
  keyDrivers: string[];
  description: string;
  relatedIndicators: string[];
}

export interface TimeSeriesPoint {
  date: string;
  value: number;
}

export interface TimeSeries {
  indicatorId: string;
  period: '1y' | '5y' | '10y';
  data: TimeSeriesPoint[];
}

export type CyclePhase = 'recovery' | 'expansion' | 'slowdown' | 'recession';
