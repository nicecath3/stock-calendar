// 월별 소식 데이터를 읽는 서버 쪽 함수. 브라우저 컴포넌트는 ./month 의 도우미만 써요.
import { MONTH_DATA } from "@/data/events";
import type { MonthEvents } from "@/types/event";
import { compareEvents } from "./month";

/** 데이터가 있는 달 목록 (YYYY-MM, 오름차순) */
function getAvailableMonths(): string[] {
  return MONTH_DATA.map((m) => m.month).sort();
}

/**
 * 첫 화면(/)에서 보여줄 달.
 * 오늘이 속한 달에 소식이 있으면 그 달, 없으면 오늘 이전의 가장 가까운 달,
 * 그것도 없으면 가장 이른 달이에요.
 */
export function getMonthForToday(today: string): string {
  const current = today.slice(0, 7);
  const months = getAvailableMonths();
  if (months.includes(current)) return current;
  const past = months.filter((m) => m < current);
  return past.length ? past[past.length - 1] : months[0];
}

/** 소식이 있는 모든 달 (달 순서, 각 달 안의 일정은 시간 순) */
export function getAllMonthEvents(): MonthEvents[] {
  return [...MONTH_DATA]
    .sort((a, b) => a.month.localeCompare(b.month))
    .map((m) => ({ ...m, events: [...m.events].sort(compareEvents) }));
}
