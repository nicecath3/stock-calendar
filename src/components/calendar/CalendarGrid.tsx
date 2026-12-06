import { useEffect, useRef } from "react";
import { COUNTRY_LABEL, IMPORTANCE_LABEL, toDateKey } from "@/lib/month";
import type { MarketEvent } from "@/types/event";
import { heatMark, isClosedDay, maxImportance } from "./heat";

interface Props {
  month: string;
  monthNumber: number;
  daysInMonth: number;
  firstWeekday: number;
  eventsByDate: Map<string, MarketEvent[]>;
  activeDate: string;
  today: string | null;
  onSelect: (date: string) => void;
  /** 화살표 키로 달 밖(이전·다음 달)으로 나갈 때 */
  onCross: (date: string) => void;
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
/** 칸에는 중요한 일정 2개까지 제목을 보여주고, 나머지는 "+N" (목록은 이미 중요한 순서예요) */
const PREVIEW_COUNT = 2;

/** 날짜를 하루씩 옮겨요 (달을 넘어갈 수 있어요) */
function shiftDate(date: string, days: number): string {
  const [y, m, d] = date.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d + days)).toISOString().slice(0, 10);
}

/** 휴대폰 점: 색만이 아니라 크기·모양으로도 중요도를 구분해요 */
const DOT_SHAPE = {
  3: "h-2 w-2",
  2: "h-1.5 w-1.5",
  1: "h-1.5 w-1.5",
} as const;

export function CalendarGrid({
  month,
  monthNumber,
  daysInMonth,
  firstWeekday,
  eventsByDate,
  activeDate,
  today,
  onSelect,
  onCross,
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
    <section id="calendar-grid" aria-label={`${monthNumber}월 달력`} className="scroll-mt-4 overflow-hidden rounded-lg border border-line bg-surface">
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
          const past = today !== null && date < today;
          const preview = listed.slice(0, PREVIEW_COUNT);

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
                // 화살표로 달 밖으로 나가면 이전·다음 달의 그 날로 넘어가요
                if (step !== 0 && (day + step < 1 || day + step > daysInMonth)) {
                  onCross(shiftDate(date, step));
                  return;
                }
                const next = e.key === "Home" ? 1 : e.key === "End" ? daysInMonth : day + step;
                if (next === day) return;
                movedByKey.current = true;
                onSelect(toDateKey(month, next));
              }}
              aria-pressed={selected}
              aria-label={`${monthNumber}월 ${day}일${isToday ? ", 오늘" : ""}${closedLabel ? `, ${closedLabel}` : ""}, 일정 ${listed.length}개${level ? `, ${IMPORTANCE_LABEL[level]}` : ""}${listed[0] ? `, ${listed[0].title}${listed.length > 1 ? ` 외 ${listed.length - 1}개` : ""}` : ""}`}
              className={`relative flex min-h-14 min-w-0 flex-col items-stretch p-1 text-left sm:min-h-28 sm:p-2 ${edge} ${
                closed ? "closed-day" : ""
              } ${selected ? "z-10 outline-2 -outline-offset-2 outline-ink" : "hover:bg-paper/60"}`}
            >
              <span className="flex items-center justify-between gap-1">
                <span
                  className={`inline-flex h-6 min-w-6 items-center justify-center rounded-full px-1 font-display text-base font-semibold leading-none sm:text-lg ${
                    isToday ? "bg-ink text-surface" : past || weekday === 0 || weekday === 6 ? "text-ink-soft" : ""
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

              {/* 모바일: 점으로 표시 (중요한 순서, 3개까지) */}
              <span className={`mt-auto flex flex-wrap items-center justify-center gap-0.5 pb-0.5 sm:hidden`}>
                {listed.slice(0, 3).map((e) => (
                  <span key={e.id} className={`rounded-full ${DOT_SHAPE[e.importance]} ${heatMark(e.importance, past)}`} />
                ))}
                {listed.length > 3 && (
                  <span className="font-display text-[11px] leading-none text-ink-soft">+{listed.length - 3}</span>
                )}
              </span>

              {/* 태블릿 이상: 제목 표시 */}
              <span className={`mt-1.5 hidden flex-col gap-1 sm:flex ${past ? "text-ink-soft" : ""}`}>
                {preview.map((e) => (
                  <span key={e.id} className="flex min-w-0 items-start gap-1.5 text-xs leading-snug">
                    <span className={`mt-[3px] h-2.5 w-1 shrink-0 rounded-full ${heatMark(e.importance, past, "border")}`} />
                    <span className="line-clamp-2 min-w-0">{e.title}</span>
                  </span>
                ))}
                {listed.length > preview.length && (
                  <span className="pl-2.5 font-display text-xs font-semibold text-ink-soft">+{listed.length - preview.length}</span>
                )}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
