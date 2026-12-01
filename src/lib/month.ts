// 데이터 파일 없이 쓰는 날짜·표시 도우미. 브라우저 쪽 컴포넌트는 여기서 가져와요.
import type { Country, MarketEvent } from "@/types/event";

export function compareEvents(a: MarketEvent, b: MarketEvent): number {
  if (a.date !== b.date) return a.date < b.date ? -1 : 1;
  // 종일 이벤트를 먼저, 그다음 시각 순
  return (a.time ?? "00:00").localeCompare(b.time ?? "00:00");
}

export const COUNTRY_LABEL: Record<Country, string> = {
  KR: "한국",
  US: "미국",
  GLOBAL: "해외",
};

export const IMPORTANCE_LABEL = {
  1: "참고",
  2: "주의",
  3: "변동성 큼",
} as const;

/** YYYY-MM 문자열에서 달력 정보를 계산합니다. */
export function getMonthInfo(month: string) {
  const [year, mon] = month.split("-").map(Number);
  const daysInMonth = new Date(year, mon, 0).getDate();
  const firstWeekday = new Date(year, mon - 1, 1).getDay(); // 0 = 일요일
  return { year, month: mon, daysInMonth, firstWeekday };
}

export function toDateKey(month: string, day: number): string {
  return `${month}-${String(day).padStart(2, "0")}`;
}

/** 현재 한국시간 날짜 (YYYY-MM-DD) */
export function todayInKorea(): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Seoul",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}
