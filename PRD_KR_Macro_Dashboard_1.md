# PRD: 한국 거시경제 지표 & 섹터 영향 분석 대시보드

**문서 버전:** v1.0  
**작성일:** 2026-06-08  
**배포 환경:** Vercel  
**상태:** Draft

---

## 1. 개요 (Overview)

### 1.1 제품 목적

한국의 실시간/최신 거시경제 지표(금리, 인플레이션, GDP, 환율, 고용 등)를 수집·시각화하고, 각 지표가 국내 주식 섹터(반도체, 금융, 에너지, 소비재 등)에 미치는 영향을 분석하여 투자 인사이트를 제공하는 웹 대시보드.

### 1.2 핵심 가치 제안

- **실시간성**: 공식 API와 크롤링을 통해 지표를 주기적으로 갱신
- **연결성**: 거시지표 ↔ 섹터 영향 관계를 시각적으로 직관적으로 표현
- **접근성**: 전문 투자자뿐 아니라 일반 투자자도 이해할 수 있는 UX

### 1.3 대상 사용자

| 사용자 유형 | 주요 니즈 |
|---|---|
| 개인 투자자 (주요) | 거시 환경 변화가 내 포트폴리오에 미치는 영향 파악 |
| 주식 스터디 그룹 | 학습 목적의 거시-섹터 관계 이해 |
| 경제 관심 직장인 | 뉴스 없이 핵심 지표 한눈에 모니터링 |

---

## 2. 문제 정의 (Problem Statement)

현재 한국 거시경제 지표는 한국은행, 통계청, KRX 등 여러 기관에 분산되어 있고, 이 지표들이 개별 섹터에 어떤 영향을 주는지 연결해서 보여주는 서비스가 없다. 투자자는 각 사이트를 직접 방문하거나 뉴스를 해석해야 하며, 이 과정에서 많은 시간과 전문 지식이 필요하다.

---

## 3. 목표 및 성공 지표 (Goals & Success Metrics)

### 3.1 제품 목표

- 핵심 거시지표 7개 이상 실시간(또는 최신) 표시
- 섹터별 영향 점수 및 시각화 제공
- 지표 상세 페이지에서 과거 트렌드 및 해설 제공
- Vercel 배포 후 Core Web Vitals LCP < 2.5초 달성

### 3.2 성공 지표 (KPIs)

| 지표 | 목표값 | 측정 방법 |
|---|---|---|
| 월간 활성 사용자 (MAU) | 런칭 3개월 내 500명 | Vercel Analytics |
| 평균 세션 시간 | 3분 이상 | Vercel Analytics |
| 데이터 갱신 성공률 | 99% 이상 | Vercel Cron 모니터링 |
| 페이지 로드 속도 (LCP) | < 2.5초 | Lighthouse |
| 모바일 사용 비율 | 40% 이상 | Analytics |

---

## 4. 범위 (Scope)

### 4.1 MVP (Phase 1) — 포함

- 거시지표 대시보드 (메인 페이지)
- 섹터별 영향 분석 패널
- 지표 상세 모달/페이지 (트렌드 차트)
- 반응형 UI (모바일 대응)
- Vercel Cron을 통한 데이터 자동 갱신

### 4.2 Phase 2 — 추후 개발

- 사용자 알림 설정 (특정 지표 임계값 도달 시 알림)
- 포트폴리오 연동 (보유 종목 입력 → 거시 리스크 자동 분석)
- AI 코멘터리 (Claude API를 활용한 지표 해설 자동 생성)
- 로그인 및 마이페이지

### 4.3 제외 범위

- 실시간 주식 시세 (HTS 수준)
- 개별 종목 분석
- 유료 구독 / 결제 시스템

---

## 5. 기능 요구사항 (Functional Requirements)

### 5.1 메인 대시보드

#### FR-01: 거시지표 카드

각 지표를 카드 형태로 표시한다.

| 지표 | 데이터 소스 | 갱신 주기 |
|---|---|---|
| 기준금리 (한국은행 기준금리) | 한국은행 ECOS API | 월 1회 (금통위 이후) |
| 소비자물가지수 (CPI) | 통계청 KOSIS API | 월 1회 |
| GDP 성장률 (전기비) | 한국은행 ECOS API | 분기 1회 |
| 원/달러 환율 | 한국은행 ECOS API / 네이버 금융 | 매 15분 |
| 코스피 지수 | KRX 또는 네이버 금융 API | 매 1분 (장중) |
| 실업률 | 통계청 KOSIS API | 월 1회 |
| 국고채 10년물 금리 | 한국은행 ECOS API | 매일 |

각 카드 표시 요소:
- 지표명 + 현재 값
- 전월/전분기 대비 변화량 및 방향 화살표
- 마지막 갱신 시각
- 클릭 시 상세 모달 열림

#### FR-02: 섹터 영향 분석 패널

거시지표의 현재 상태를 종합하여 KOSPI 11개 섹터에 대한 영향 점수를 표시한다.

대상 섹터:
- 반도체/IT
- 금융 (은행, 증권, 보험)
- 에너지/화학
- 소비재 (내수)
- 수출 제조 (자동차, 조선)
- 헬스케어/바이오
- 유틸리티
- 부동산/건설
- 통신
- 원자재/철강

표시 방식:
- 각 섹터별 영향 점수 (-5 ~ +5) 바 차트
- 긍정/부정 색상 구분 (초록/빨강)
- 주요 영향 지표 태그 (예: "금리↑ 영향")
- 클릭 시 해당 섹터 상세 해설 모달

#### FR-03: 영향 관계 매핑 로직

지표 변화 방향에 따라 섹터 영향 점수를 계산하는 규칙 기반 엔진을 구현한다.

```
예시 규칙:
- 금리 상승 → 금융(+2), 부동산(-3), 성장주IT(-2), 유틸리티(-1)
- 원화 약세(환율↑) → 수출제조(+2), 반도체(+1), 내수소비(-1)
- CPI 상승 → 에너지(+2), 원자재(+1), 소비재(-2)
```

규칙 파일은 `src/config/sector-rules.ts`에 JSON 형태로 관리한다.

#### FR-04: 트렌드 차트 (상세 모달)

지표 카드 클릭 시 나타나는 모달에서 제공:
- 최근 12개월 / 5년 시계열 차트
- 해당 지표와 관련 섹터 지수의 상관관계 차트
- 현재 수치의 역사적 맥락 (하위 몇 % 수준인지 등)

#### FR-05: 경기 사이클 인디케이터

현재 경기 국면(회복 / 확장 / 둔화 / 침체)을 시각적으로 표시한다.
- 주요 선행지표(경기선행지수 CLI) 기반 자동 판단
- 현재 국면에 유리한 섹터 강조 표시

### 5.2 데이터 수집 (Backend)

#### FR-06: API 연동 및 데이터 파이프라인

Vercel API Routes를 사용하여 외부 API를 서버사이드에서 호출한다.

```
/api/indicators          - 전체 지표 최신값 반환
/api/indicators/[id]     - 특정 지표 시계열 데이터 반환
/api/sectors             - 섹터별 영향 점수 반환
/api/refresh             - Cron 트리거용 데이터 갱신 엔드포인트
```

#### FR-07: 데이터 캐싱

- Vercel KV (Redis)에 캐싱하여 외부 API 호출 빈도 최소화
- 지표별 TTL 설정 (환율: 15분, 금리: 24시간, CPI: 30일)
- 외부 API 장애 시 캐시 데이터로 fallback

#### FR-08: Cron 스케줄링

Vercel Cron Jobs를 통해 지표를 자동으로 갱신한다.

```
환율/코스피: */15 * * * *  (15분마다)
일일 지표:  0 9 * * 1-5    (평일 오전 9시)
월간 지표:  0 8 1 * *      (매월 1일 오전 8시)
```

---

## 6. 비기능 요구사항 (Non-Functional Requirements)

### 6.1 성능

- 초기 페이지 로드 LCP: < 2.5초
- API 응답 시간 (캐시 히트 시): < 200ms
- API 응답 시간 (캐시 미스 시): < 3초
- 동시 접속 100명 이상 처리 (Vercel Edge Functions 활용)

### 6.2 가용성

- Vercel 플랫폼 SLA 준수 (99.99%)
- 외부 API 장애 시 마지막 성공 캐시 데이터 표시 + 안내 메시지

### 6.3 보안

- 외부 API 키는 Vercel Environment Variables에만 저장 (코드에 노출 금지)
- API Routes에 Rate Limiting 적용 (IP당 분당 60회)
- HTTPS 강제 (Vercel 기본 제공)

### 6.4 접근성

- WCAG 2.1 AA 수준 준수
- 스크린리더 지원 (aria-label, role 적용)
- 키보드 네비게이션 지원

### 6.5 반응형

| 브레이크포인트 | 레이아웃 |
|---|---|
| Mobile (< 768px) | 1열, 지표 카드 세로 스크롤 |
| Tablet (768–1024px) | 2열 그리드 |
| Desktop (> 1024px) | 3–4열 그리드, 사이드바 패널 |

---

## 7. 기술 스택 (Tech Stack)

### 7.1 프론트엔드

| 구분 | 기술 | 이유 |
|---|---|---|
| 프레임워크 | Next.js 14 (App Router) | Vercel 최적화, RSC, ISR 지원 |
| 언어 | TypeScript | 타입 안정성, 유지보수성 |
| 스타일링 | Tailwind CSS | 빠른 개발, Vercel과 호환 최적 |
| 차트 | Recharts | React 친화적, 커스터마이징 용이 |
| 상태관리 | Zustand | 경량, 전역 필터 상태 관리 |
| 데이터 페칭 | TanStack Query (React Query) | 캐싱, 자동 갱신, 에러 처리 |
| 아이콘 | Lucide React | Tree-shakeable, 경량 |

### 7.2 백엔드 / 인프라

| 구분 | 기술 | 이유 |
|---|---|---|
| API Routes | Next.js API Routes (Edge Runtime) | Vercel Edge 최적화 |
| 캐싱/DB | Vercel KV (Upstash Redis) | Serverless 환경 적합 |
| 스케줄링 | Vercel Cron Jobs | 별도 서버 불필요 |
| 배포 | Vercel | 자동 CI/CD, Edge Network |
| 모니터링 | Vercel Analytics + Speed Insights | 빌트인 성능 모니터링 |

### 7.3 외부 데이터 API

| 데이터 | API | 인증 방식 | 비용 |
|---|---|---|---|
| 금리, GDP, CPI, 국고채 | 한국은행 ECOS Open API | API Key (무료) | 무료 |
| 통계청 주요 지표 | 통계청 KOSIS Open API | API Key (무료) | 무료 |
| 환율 (실시간) | 한국은행 ECOS API | API Key | 무료 |
| 코스피/코스닥 | KRX 정보데이터시스템 | 무인증 일부 | 무료 |
| 경기선행지수 (CLI) | OECD Data API | 무인증 | 무료 |

---

## 8. 시스템 아키텍처

```
┌─────────────────────────────────────────────────┐
│                   Vercel Platform                 │
│                                                   │
│  ┌─────────────┐    ┌─────────────────────────┐  │
│  │  Next.js    │    │   API Routes (Edge)      │  │
│  │  App Router │◄──►│                          │  │
│  │  (RSC/CSR)  │    │  /api/indicators         │  │
│  └─────────────┘    │  /api/sectors            │  │
│                     │  /api/refresh (Cron)     │  │
│  ┌─────────────┐    └────────────┬────────────┘  │
│  │  Vercel KV  │◄────────────────┘               │
│  │  (Redis)    │                                  │
│  └─────────────┘                                  │
└────────────────────────────┬────────────────────┘
                             │ HTTP
          ┌──────────────────┼──────────────────┐
          ▼                  ▼                   ▼
   한국은행 ECOS API    통계청 KOSIS API    KRX API
```

---

## 9. 디자인 요구사항

### 9.1 UI 원칙

- **정보 밀도 우선**: 한 화면에서 최대한 많은 지표를 파악할 수 있어야 함
- **색상 의미 일관성**: 상승/긍정=초록(#16A34A), 하락/부정=빨강(#DC2626), 중립=회색
- **다크모드 지원**: 시스템 설정 자동 감지 + 수동 토글
- **데이터 신뢰성 표시**: 각 지표에 마지막 갱신 시각 항상 표시

### 9.2 주요 화면

**메인 대시보드:**
```
┌──────────────────────────────────────────────────────┐
│  로고           [다크모드] [마지막 갱신: 09:32]        │
├──────────────────────────────────────────────────────┤
│  경기 사이클 인디케이터: [회복기 ●○○○]                │
├──────────────────────────────────────────────────────┤
│  [금리 3.5%↓]  [CPI 2.1%→]  [환율 1,380↑]           │
│  [GDP 0.8%↑]   [실업률 2.9%→] [국고채 3.2%↑]        │
├──────────────────────────────────────────────────────┤
│  섹터 영향 분석                                        │
│  반도체/IT  ████████░░  +3.2  [금리↓,환율↑]          │
│  금융       ██████░░░░  +2.1  [금리↓영향]             │
│  부동산     ██░░░░░░░░  -1.8  [금리↑우려]             │
│  ...                                                  │
└──────────────────────────────────────────────────────┘
```

---

## 10. 데이터 모델

### 10.1 Indicator (지표)

```typescript
interface Indicator {
  id: string;                    // 'base-rate' | 'cpi' | 'gdp' | 'exchange-rate' ...
  name: string;                  // '기준금리'
  nameEn: string;                // 'Base Rate'
  value: number;                 // 3.50
  unit: string;                  // '%' | '원' | 'pt'
  change: number;                // +0.25 (전월 대비)
  changePercent: number;
  direction: 'up' | 'down' | 'neutral';
  updatedAt: string;             // ISO 8601
  source: string;                // '한국은행 ECOS'
  refreshInterval: number;       // 초 단위
}
```

### 10.2 SectorImpact (섹터 영향)

```typescript
interface SectorImpact {
  sectorId: string;              // 'semiconductor' | 'finance' ...
  sectorName: string;            // '반도체/IT'
  score: number;                 // -5 ~ +5
  direction: 'positive' | 'negative' | 'neutral';
  keyDrivers: string[];          // ['금리↓', '환율↑']
  description: string;           // 해설 텍스트
  relatedIndicators: string[];   // ['base-rate', 'exchange-rate']
}
```

### 10.3 TimeSeries (시계열)

```typescript
interface TimeSeriesPoint {
  date: string;    // 'YYYY-MM-DD'
  value: number;
}

interface TimeSeries {
  indicatorId: string;
  period: '1y' | '5y' | '10y';
  data: TimeSeriesPoint[];
}
```

---

## 11. API 명세

### GET /api/indicators

최신 거시지표 전체 목록 반환

**Response:**
```json
{
  "updatedAt": "2026-06-08T09:30:00+09:00",
  "indicators": [
    {
      "id": "base-rate",
      "name": "기준금리",
      "value": 3.50,
      "unit": "%",
      "change": -0.25,
      "direction": "down",
      "updatedAt": "2026-05-16T10:00:00+09:00"
    }
  ]
}
```

### GET /api/indicators/[id]/history?period=1y

특정 지표 시계열 데이터 반환

### GET /api/sectors

섹터별 영향 점수 반환

**Response:**
```json
{
  "cyclePhase": "recovery",
  "sectors": [
    {
      "sectorId": "semiconductor",
      "sectorName": "반도체/IT",
      "score": 3.2,
      "direction": "positive",
      "keyDrivers": ["금리↓", "환율↑"],
      "description": "금리 인하로 성장주 밸류에이션 부담 완화..."
    }
  ]
}
```

### POST /api/refresh (Cron 전용)

데이터 갱신 트리거. `CRON_SECRET` 헤더 인증 필요.

---

## 12. 개발 단계 (Milestones)

### Phase 1-A: 기반 구축 (1~2주차)

- [ ] Next.js 14 프로젝트 초기 세팅 (TypeScript, Tailwind, ESLint)
- [ ] Vercel 프로젝트 연결 및 환경변수 설정
- [ ] 한국은행 ECOS API 연동 및 테스트
- [ ] Vercel KV 세팅 및 캐싱 레이어 구현
- [ ] 기본 데이터 모델 및 타입 정의

### Phase 1-B: 핵심 UI 개발 (3~4주차)

- [ ] 지표 카드 컴포넌트 (IndicatorCard)
- [ ] 섹터 영향 바 차트 (SectorImpactBar)
- [ ] 경기 사이클 인디케이터 컴포넌트
- [ ] 메인 대시보드 레이아웃 (반응형)
- [ ] 다크모드 구현

### Phase 1-C: 데이터 고도화 (5~6주차)

- [ ] 시계열 차트 (Recharts) 구현
- [ ] 지표 상세 모달
- [ ] 섹터 영향 규칙 엔진 완성
- [ ] Vercel Cron Jobs 설정 및 테스트
- [ ] 에러/로딩 상태 처리

### Phase 1-D: QA 및 배포 (7주차)

- [ ] E2E 테스트 (Playwright)
- [ ] Lighthouse 성능 최적화
- [ ] Vercel Analytics 설정
- [ ] 프로덕션 배포 및 모니터링 확인
- [ ] README 및 문서 작성

---

## 13. 리스크 및 대응 방안

| 리스크 | 발생 가능성 | 영향도 | 대응 방안 |
|---|---|---|---|
| 한국은행 ECOS API 장애 | 중 | 높음 | Vercel KV 캐시 fallback + 사용자 안내 배너 |
| KOSPI 실시간 데이터 수급 어려움 | 높음 | 중간 | 네이버 금융 스크래핑 또는 15분 지연 데이터로 대체 |
| Vercel 무료 플랜 실행시간 초과 | 중 | 중간 | Edge Runtime 사용 + Pro 플랜 업그레이드 검토 |
| 섹터 영향 점수의 주관성 논란 | 중 | 낮음 | 규칙 근거 문서화, 학술/보고서 인용 표기 |
| 모바일 데이터 시각화 가독성 저하 | 중 | 중간 | 모바일 전용 간소화 뷰 별도 설계 |

---

## 14. 파일 구조 (예시)

```
/
├── app/
│   ├── page.tsx                    # 메인 대시보드
│   ├── layout.tsx
│   ├── globals.css
│   └── api/
│       ├── indicators/
│       │   ├── route.ts            # GET /api/indicators
│       │   └── [id]/
│       │       └── history/
│       │           └── route.ts
│       ├── sectors/
│       │   └── route.ts
│       └── refresh/
│           └── route.ts            # Cron 엔드포인트
├── components/
│   ├── dashboard/
│   │   ├── IndicatorCard.tsx
│   │   ├── SectorImpactPanel.tsx
│   │   ├── CycleIndicator.tsx
│   │   └── TrendChart.tsx
│   └── ui/
│       ├── Modal.tsx
│       ├── Badge.tsx
│       └── Skeleton.tsx
├── lib/
│   ├── api/
│   │   ├── ecos.ts                 # 한국은행 ECOS API 클라이언트
│   │   ├── kosis.ts                # 통계청 KOSIS API 클라이언트
│   │   └── krx.ts                  # KRX 데이터 클라이언트
│   ├── cache/
│   │   └── kv.ts                   # Vercel KV 캐싱 유틸
│   └── utils/
│       └── format.ts               # 숫자/날짜 포맷 유틸
├── config/
│   └── sector-rules.ts             # 섹터 영향 규칙 정의
├── types/
│   └── index.ts                    # 공통 타입 정의
├── vercel.json                     # Cron 스케줄 설정
├── .env.local                      # API 키 (gitignore)
└── .env.example                    # 환경변수 템플릿
```

---

## 15. 환경변수

```bash
# .env.example

# 한국은행 ECOS API
ECOS_API_KEY=your_ecos_api_key

# 통계청 KOSIS API
KOSIS_API_KEY=your_kosis_api_key

# Vercel KV (자동 주입)
KV_REST_API_URL=
KV_REST_API_TOKEN=

# Cron 보안 시크릿
CRON_SECRET=your_random_secret_here

# 환경 구분
NEXT_PUBLIC_ENV=development
```

---

## 16. vercel.json 설정

```json
{
  "crons": [
    {
      "path": "/api/refresh?type=realtime",
      "schedule": "*/15 * * * *"
    },
    {
      "path": "/api/refresh?type=daily",
      "schedule": "0 9 * * 1-5"
    },
    {
      "path": "/api/refresh?type=monthly",
      "schedule": "0 8 1 * *"
    }
  ]
}
```

---

## 부록 A: 섹터 영향 규칙 예시

```typescript
// config/sector-rules.ts
export const SECTOR_RULES = {
  semiconductor: {
    name: '반도체/IT',
    rules: [
      { indicator: 'base-rate',    direction: 'down',  score: +2, reason: '성장주 할인율 감소' },
      { indicator: 'exchange-rate', direction: 'up',   score: +1.5, reason: '수출 매출 원화 환산 증가' },
      { indicator: 'cpi',          direction: 'up',    score: -1, reason: '원가 압박' },
    ]
  },
  finance: {
    name: '금융',
    rules: [
      { indicator: 'base-rate',    direction: 'up',    score: +2.5, reason: '예대마진 확대' },
      { indicator: 'base-rate',    direction: 'down',  score: -2,  reason: '예대마진 축소' },
      { indicator: 'gdp',          direction: 'up',    score: +1,  reason: '대출 수요 증가' },
    ]
  },
  // ...
}
```

---

**문서 이력**

| 버전 | 날짜 | 변경 내용 |
|---|---|---|
| v1.0 | 2026-06-08 | 초안 작성 |
