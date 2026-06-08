export interface SectorRule {
  indicator: string;
  direction: 'up' | 'down';
  score: number;
  reason: string;
}

export interface SectorRuleSet {
  name: string;
  rules: SectorRule[];
}

export const SECTOR_RULES: Record<string, SectorRuleSet> = {
  semiconductor: {
    name: '반도체/IT',
    rules: [
      { indicator: 'base-rate', direction: 'down', score: 2, reason: '성장주 할인율 감소' },
      { indicator: 'exchange-rate', direction: 'up', score: 1.5, reason: '수출 매출 원화 환산 증가' },
      { indicator: 'cpi', direction: 'up', score: -1, reason: '원가 압박' },
    ],
  },
  finance: {
    name: '금융',
    rules: [
      { indicator: 'base-rate', direction: 'up', score: 2.5, reason: '예대마진 확대' },
      { indicator: 'base-rate', direction: 'down', score: -2, reason: '예대마진 축소' },
      { indicator: 'gdp', direction: 'up', score: 1, reason: '대출 수요 증가' },
    ],
  },
  energy: {
    name: '에너지/화학',
    rules: [
      { indicator: 'cpi', direction: 'up', score: 2, reason: '에너지 가격 전가력' },
    ],
  },
  consumer: {
    name: '소비재 (내수)',
    rules: [
      { indicator: 'cpi', direction: 'up', score: -2, reason: '실질 구매력 감소' },
      { indicator: 'exchange-rate', direction: 'up', score: -1, reason: '수입 원가 상승' },
    ],
  },
  exportManufacturing: {
    name: '수출 제조 (자동차, 조선)',
    rules: [
      { indicator: 'exchange-rate', direction: 'up', score: 2, reason: '원화 약세로 가격 경쟁력 상승' },
    ],
  },
  healthcare: {
    name: '헬스케어/바이오',
    rules: [
      { indicator: 'base-rate', direction: 'down', score: 1.5, reason: '성장주 밸류에이션 부담 완화' },
    ],
  },
  utilities: {
    name: '유틸리티',
    rules: [
      { indicator: 'base-rate', direction: 'up', score: -1, reason: '배당주 매력 감소 및 차입비용 증가' },
    ],
  },
  realEstate: {
    name: '부동산/건설',
    rules: [
      { indicator: 'base-rate', direction: 'up', score: -3, reason: '대출이자 부담 증가, 수요 위축' },
      { indicator: 'base-rate', direction: 'down', score: 2, reason: '대출이자 부담 완화, 수요 회복' },
    ],
  },
  telecom: {
    name: '통신',
    rules: [
      { indicator: 'base-rate', direction: 'up', score: -0.5, reason: '배당주 매력 상대적 감소' },
    ],
  },
  materials: {
    name: '원자재/철강',
    rules: [
      { indicator: 'cpi', direction: 'up', score: 1, reason: '원자재 가격 상승 전가' },
      { indicator: 'gdp', direction: 'up', score: 1, reason: '산업 수요 증가' },
    ],
  },
};
