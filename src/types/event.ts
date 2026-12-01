// 아래 배열들은 scripts/validate-events.mjs 가 그대로 읽어서 데이터 검사에 써요.
// 값을 추가·변경하면 검사 기준도 같이 바뀌어요.

/** 이벤트가 영향을 주는 시장 */
export const COUNTRIES = ["KR", "US", "GLOBAL"] as const;
export type Country = (typeof COUNTRIES)[number];

/** 1: 참고, 2: 주의, 3: 큰 변동성 예상 */
export type Importance = 1 | 2 | 3;

/**
 * 일정 종류
 * - 정책: 정부·금융당국 대책 (증안펀드 등)
 * - 행사: 전시회·컨퍼런스 (CES 등)
 * - 장운영: 조기폐장, 폐장일, 개장 지연 등 거래 시간 변경
 * - 휴장: 하루 종일 시장이 열리지 않는 날
 */
export const EVENT_CATEGORIES = [
  "만기",
  "금리",
  "경제지표",
  "지수변경",
  "수급",
  "실적",
  "정치",
  "정책",
  "행사",
  "장운영",
  "휴장",
] as const;
export type EventCategory = (typeof EVENT_CATEGORIES)[number];

export interface MarketEvent {
  id: string;
  /** 한국시간 기준 날짜 (YYYY-MM-DD) */
  date: string;
  /** 한국시간 기준 시각 (HH:mm), 종일 이벤트면 생략 */
  time?: string;
  country: Country;
  category: EventCategory;
  importance: Importance;
  title: string;
  summary: string;
  /** 공식 일정으로 확인됐는지 여부. false면 예상 일정 */
  confirmed: boolean;
  /** 시장이 예상하는 결과 (금리 결정 확률, 경제지표 예상치 등) */
  forecast?: MarketForecast;
  /** 지난 일정의 실제 결과 */
  result?: EventResult;
}

/** 예상보다 높음 / 예상 수준 / 예상보다 낮음 */
export const VS_EXPECTATIONS = ["above", "inline", "below"] as const;

export interface EventResult {
  /** 한 줄 결과. 예: "기준금리 0.25%p 인하 (2.25%)" */
  headline: string;
  /** 시장 예상과 비교 */
  vsExpectation?: (typeof VS_EXPECTATIONS)[number];
  /** 시장 반응. 예: "코스피 -1.2%, 나스닥 +0.8%" */
  marketReaction?: string;
  /** 화면 확인용 예시 값이면 true (실제 수집 값이 아님) */
  sample?: boolean;
}

/** 결과별 확률. 예: 금리 동결 72% */
export interface ForecastProbability {
  label: string;
  /** 0~100 */
  percent: number;
}

export interface MarketForecast {
  /** 무엇에 대한 예상인지. 예: "CPI 전년 대비", "비농업 고용" */
  metric?: string;
  /** 시장 예상치(컨센서스) */
  consensus?: string;
  /** 직전 발표치 */
  previous?: string;
  /** 발표 후 실제 결과 */
  actual?: string;
  /** 결과별 확률 (금리 결정 등) */
  probabilities?: ForecastProbability[];
  /** 출처. 예: "CME FedWatch", "시장 컨센서스" */
  source?: string;
  /** 예상을 모은 날짜 (YYYY-MM-DD) */
  asOf?: string;
  /** 화면 확인용 예시 값이면 true (실제 수집 값이 아님) */
  sample?: boolean;
}

export interface MonthEvents {
  /** YYYY-MM */
  month: string;
  /** 마지막 수집 시각 (ISO 8601). 아직 모은 적 없는 달이면 null */
  updatedAt: string | null;
  events: MarketEvent[];
}
