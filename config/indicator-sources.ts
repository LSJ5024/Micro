export interface EcosIndicatorSource {
  provider: 'ecos';
  statCode: string;
  itemCode1?: string;
  cycle: 'D' | 'M' | 'Q' | 'A';
}

export interface KosisIndicatorSource {
  provider: 'kosis';
  orgId: string;
  tblId: string;
  itmId: string;
  objL1?: string;
  prdSe: 'M' | 'Q' | 'Y';
}

export type IndicatorSource = EcosIndicatorSource | KosisIndicatorSource;

export interface IndicatorMeta {
  id: string;
  name: string;
  nameEn: string;
  unit: string;
  source: string;
  refreshInterval: number;
  refreshGroup: 'realtime' | 'daily' | 'monthly';
  dataSource: IndicatorSource;
}

export const INDICATOR_SOURCES: IndicatorMeta[] = [
  {
    id: 'base-rate',
    name: '기준금리',
    nameEn: 'Base Rate',
    unit: '%',
    source: '한국은행 ECOS',
    refreshInterval: 60 * 60 * 24,
    refreshGroup: 'monthly',
    dataSource: { provider: 'ecos', statCode: '722Y001', itemCode1: '0101000', cycle: 'M' },
  },
  {
    id: 'cpi',
    name: '소비자물가지수',
    nameEn: 'CPI',
    unit: 'pt',
    source: '통계청 KOSIS',
    refreshInterval: 60 * 60 * 24 * 30,
    refreshGroup: 'monthly',
    dataSource: { provider: 'ecos', statCode: '901Y009', itemCode1: '0', cycle: 'M' },
  },
  {
    id: 'gdp',
    name: 'GDP 성장률',
    nameEn: 'GDP Growth',
    unit: '%',
    source: '한국은행 ECOS',
    refreshInterval: 60 * 60 * 24 * 90,
    refreshGroup: 'monthly',
    dataSource: { provider: 'ecos', statCode: '200Y001', itemCode1: '10101', cycle: 'Q' },
  },
  {
    id: 'exchange-rate',
    name: '원/달러 환율',
    nameEn: 'KRW/USD',
    unit: '원',
    source: '한국은행 ECOS',
    refreshInterval: 60 * 15,
    refreshGroup: 'realtime',
    dataSource: { provider: 'ecos', statCode: '731Y001', itemCode1: '0000001', cycle: 'D' },
  },
  {
    id: 'treasury-10y',
    name: '국고채 10년물 금리',
    nameEn: 'Treasury 10Y',
    unit: '%',
    source: '한국은행 ECOS',
    refreshInterval: 60 * 60 * 24,
    refreshGroup: 'daily',
    dataSource: { provider: 'ecos', statCode: '817Y002', itemCode1: '010210000', cycle: 'D' },
  },
  {
    id: 'unemployment-rate',
    name: '실업률',
    nameEn: 'Unemployment Rate',
    unit: '%',
    source: '통계청 KOSIS',
    refreshInterval: 60 * 60 * 24 * 30,
    refreshGroup: 'monthly',
    dataSource: { provider: 'kosis', orgId: '101', tblId: 'DT_1DA7001S', itmId: 'T20', objL1: '13103', prdSe: 'M' },
  },
];
