import type { Importance, MarketEvent } from "@/types/event";

export const HEAT_BG: Record<Importance, string> = {
  1: "bg-heat-1",
  2: "bg-heat-2",
  3: "bg-heat-3",
};

/** 지난 날: 색을 채우지 않고 같은 색 테두리만 (반투명으로 섞여 색이 변하지 않게) */
export const HEAT_OUTLINE: Record<Importance, string> = {
  1: "border-heat-1",
  2: "border-heat-2",
  3: "border-heat-3",
};

/** 중요도 표시 색: 다가올 날은 채우고, 지난 날은 테두리만 */
export function heatMark(level: Importance, past: boolean, border = "border-[1.5px]"): string {
  return past ? `${border} ${HEAT_OUTLINE[level]}` : HEAT_BG[level];
}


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
