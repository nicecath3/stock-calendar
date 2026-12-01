import type { Importance, MarketEvent } from "@/types/event";

export const HEAT_BG: Record<Importance, string> = {
  1: "bg-heat-1",
  2: "bg-heat-2",
  3: "bg-heat-3",
};

export const HEAT_BORDER: Record<Importance, string> = {
  1: "border-heat-1",
  2: "border-heat-2",
  3: "border-heat-3",
};

export function maxImportance(events: MarketEvent[]): Importance | null {
  if (events.length === 0) return null;
  return events.reduce<Importance>(
    (max, e) => (e.importance > max ? e.importance : max),
    1,
  );
}

/** 하루 변동성 점수: 이벤트 중요도 합 (휴장은 제외) */
export function heatScore(events: MarketEvent[]): number {
  return events
    .filter((e) => e.category !== "휴장")
    .reduce((sum, e) => sum + e.importance, 0);
}

export function isClosedDay(events: MarketEvent[]): boolean {
  return events.some((e) => e.category === "휴장");
}
