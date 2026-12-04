import { useEffect, useRef } from "react";
import { COUNTRY_LABEL, IMPORTANCE_LABEL, toDateKey } from "@/lib/month";
import type { MarketEvent } from "@/types/event";
import { HEAT_BG, isClosedDay, maxImportance } from "./heat";

interface Props {
  month: string;
  monthNumber: number;
  daysInMonth: number;
  firstWeekday: number;
  eventsByDate: Map<string, MarketEvent[]>;
  activeDate: string;
  today: string | null;
  onSelect: (date: string) => void;
}

const WEEKDAYS = ["일", "월", "화", "수", "목", "금", "토"];

/** 화살표 키로 움직일 날 수 (Home/End 는 달의 처음/끝) */
const ARROW_STEP: Record<string, number> = {
  ArrowLeft: -1,
  ArrowRight: 1,
  ArrowUp: -7,
  ArrowDown: 7,
  Home: 0,
  End: 0,
};

/** 휴장 국가에 따라 "한국 휴장" / "미국 휴장" / "한미 휴장" */
function getClosedLabel(events: MarketEvent[]): string | null {
  const countries = new Set(events.filter((e) => e.category === "휴장").map((e) => e.country));
  if (countries.size === 0) return null;
  if (countries.has("KR") && countries.has("US")) return "한미 휴장";
  const [only] = countries;
  return `${COUNTRY_LABEL[only]} 휴장`;
}
/** 일정이 3개 이상이면 가장 중요한 1개만 보여주고 나머지는 "N개 더 있음"으로 줄여요 */
const COLLAPSE_FROM = 3;
function previewEvents(events: MarketEvent[]): MarketEvent[] {
  if (events.length < COLLAPSE_FROM) return events;
  // 중요도가 같으면 시간순으로 먼저 오는 일정
  const top = events.reduce((best, e) => (e.importance > best.importance ? e : best));
  return [top];
}

export function CalendarGrid({
  month,
  monthNumber,
  daysInMonth,
  firstWeekday,
  eventsByDate,
  activeDate,
  today,
  onSelect,
}: Props) {
  const cells: (number | null)[] = [
    ...Array.from({ length: firstWeekday }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];
  while (cells.length % 7 !== 0) cells.push(null);

  // 화살표 키로 날짜를 옮기면, 다시 그려진 뒤 새 날짜로 포커스를 옮겨요
  const gridRef = useRef<HTMLDivElement>(null);
  const movedByKey = useRef(false);
  useEffect(() => {
    if (!movedByKey.current) return;
    movedByKey.current = false;
    gridRef.current?.querySelector<HTMLButtonElement>(`[data-date="${activeDate}"]`)?.focus();
  }, [activeDate]);

  return (
    <section aria-label={`${monthNumber}월 달력`} className="overflow-hidden rounded-lg border border-line bg-surface">
      <div className="grid grid-cols-7 border-b border-line text-center text-xs font-medium text-ink-soft">
        {WEEKDAYS.map((w) => (
          <div key={w} className="py-2">
            {w}
          </div>
        ))}
      </div>

      <div ref={gridRef} className="grid grid-cols-7">
        {cells.map((day, i) => {
          const edge = `${i % 7 !== 6 ? "border-r" : ""} ${i < cells.length - 7 ? "border-b" : ""} border-line`;
          if (day === null) {
            return <div key={`blank-${i}`} className={`${edge} bg-paper/50`} />;
          }

          const date = toDateKey(month, day);
          const events = eventsByDate.get(date) ?? [];
          const closed = isClosedDay(events);
          const listed = events.filter((e) => e.category !== "휴장");
          const closedLabel = getClosedLabel(events);
          const level = maxImportance(listed);
          const selected = date === activeDate;
          const isToday = date === today;
          const weekday = i % 7;

          return (
            <button
              key={date}
              type="button"
              data-date={date}
              // 키보드: 선택한 날짜 하나만 Tab 으로 들어오고, 나머지는 화살표로 이동
              tabIndex={selected ? 0 : -1}
              onClick={() => onSelect(date)}
              onKeyDown={(e) => {
                const step = ARROW_STEP[e.key];
                if (step === undefined) return;
                e.preventDefault();
                const next =
                  e.key === "Home" ? 1 : e.key === "End" ? daysInMonth : Math.min(daysInMonth, Math.max(1, day + step));
                if (next === day) return;
                movedByKey.current = true;
                onSelect(toDateKey(month, next));
              }}
              aria-pressed={selected}
              aria-label={`${monthNumber}월 ${day}일${isToday ? ", 오늘" : ""}, 일정 ${events.length}개${level ? `, ${IMPORTANCE_LABEL[level]}` : ""}`}
              className={`relative flex min-h-14 min-w-0 flex-col items-stretch p-1 text-left sm:min-h-28 sm:p-2 ${edge} ${
                closed ? "closed-day" : ""
              } ${selected ? "z-10 outline-2 -outline-offset-2 outline-ink" : "hover:bg-paper/60"}`}
            >
              <span className="flex items-center justify-between gap-1">
                <span
                  className={`inline-flex h-6 min-w-6 items-center justify-center rounded-full px-1 font-display text-base font-semibold leading-none sm:text-lg ${
                    isToday ? "bg-ink text-surface" : weekday === 0 || weekday === 6 ? "text-ink-soft" : ""
                  }`}
                >
                  {day}
                </span>
                {closedLabel && (
                  <span className="hidden shrink-0 whitespace-nowrap rounded bg-paper px-1 py-px text-[11px] font-medium text-ink-soft sm:inline">
                    {closedLabel}
                  </span>
                )}
              </span>

              {/* 모바일: 날짜 아래 작게 휴장 국가 표시 */}
              {closedLabel && (
                <span className="mt-0.5 whitespace-nowrap text-center text-[11px] font-medium leading-tight tracking-tighter text-ink-soft sm:hidden">
                  {closedLabel}
                </span>
              )}

              {/* 모바일: 점으로 표시 */}
              <span className="mt-auto flex flex-wrap justify-center gap-0.5 pb-0.5 sm:hidden">
                {listed.slice(0, 4).map((e) => (
                  <span key={e.id} className={`h-1.5 w-1.5 rounded-full ${HEAT_BG[e.importance]}`} />
                ))}
              </span>

              {/* 태블릿 이상: 제목 표시 */}
              <span className="mt-1.5 hidden flex-col gap-1 sm:flex">
                {previewEvents(listed).map((e) => (
                  <span key={e.id} className="flex min-w-0 items-start gap-1.5 text-xs leading-snug">
                    <span className={`mt-[3px] h-2.5 w-1 shrink-0 rounded-full ${HEAT_BG[e.importance]}`} />
                    <span className="line-clamp-2 min-w-0">{e.title}</span>
                  </span>
                ))}
                {listed.length > previewEvents(listed).length && (
                  <span className="pl-2.5 text-[11px] text-ink-soft">
                    일정 {listed.length - previewEvents(listed).length}개 더 있음
                  </span>
                )}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
