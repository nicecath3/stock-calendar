import { COUNTRY_LABEL } from "@/lib/month";
import type { MarketEvent, MonthEvents } from "@/types/event";
import { HEAT_BG } from "./calendar/heat";

interface Props {
  months: MonthEvents[];
  /** 오늘 (한국시간, YYYY-MM-DD) */
  today: string;
  onPick: (date: string) => void;
  /** 이번 달이 아닌 달을 보고 있을 때: 이 띠는 오늘 기준이라고 분명히 알려요 */
  awayFromToday?: boolean;
}

/** 오늘부터 며칠 안의 일정을 보여줄지 */
const RANGE_DAYS = 14;
const MAX_CARDS = 8;
/** 이 중요도(3: 변동성 큼)인 일정만 보여줘요 */
const MIN_IMPORTANCE = 3;
const WEEKDAYS = ["일", "월", "화", "수", "목", "금", "토"];

function addDays(date: string, days: number): string {
  const [y, m, d] = date.split("-").map(Number);
  const next = new Date(Date.UTC(y, m - 1, d + days));
  return next.toISOString().slice(0, 10);
}

function daysBetween(from: string, to: string): number {
  return Math.round((Date.parse(`${to}T00:00:00Z`) - Date.parse(`${from}T00:00:00Z`)) / 86_400_000);
}

function dDayLabel(diff: number): string {
  if (diff === 0) return "오늘";
  if (diff === 1) return "내일";
  return `D-${diff}`;
}

/** 앞으로 2주 안의 큰 일정 (변동성 큼만, 휴장 제외) */
function getUpcoming(months: MonthEvents[], today: string): MarketEvent[] {
  const end = addDays(today, RANGE_DAYS - 1);
  return months
    .flatMap((m) => m.events)
    .filter((e) => e.date >= today && e.date <= end && e.importance === MIN_IMPORTANCE && e.category !== "휴장")
    .slice(0, MAX_CARDS);
}

/** 캘린더 위 "다가오는 큰 일정" 띠 */
export function UpcomingStrip({ months, today, onPick, awayFromToday = false }: Props) {
  const events = getUpcoming(months, today);

  return (
    <section aria-labelledby="upcoming-title" className="mt-6 sm:mt-8">
      <div className="flex items-baseline justify-between gap-3">
        <h2 id="upcoming-title" className="text-base font-bold sm:text-lg">
          다가오는 큰 일정
        </h2>
        <span className={`text-xs ${awayFromToday ? "font-semibold text-ink" : "text-ink-soft"}`}>
          {awayFromToday ? "오늘 기준 앞으로 2주" : "앞으로 2주"}
        </span>
      </div>

      {events.length === 0 ? (
        <p className="mt-3 rounded-lg border border-dashed border-line px-4 py-4 text-sm text-ink-soft">
          앞으로 2주 동안은 큰 일정이 없어요.
        </p>
      ) : (
        <ol className="-mx-4 mt-3 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 [scrollbar-width:thin] sm:mx-0 sm:px-0">
          {events.map((e) => {
            const diff = daysBetween(today, e.date);
            const [, m, d] = e.date.split("-").map(Number);
            const weekday = WEEKDAYS[new Date(`${e.date}T00:00:00Z`).getUTCDay()];
            return (
              <li key={e.id} className="w-[13.5rem] shrink-0 snap-start sm:w-56">
                <button
                  type="button"
                  onClick={() => onPick(e.date)}
                  className="flex h-full w-full flex-col rounded-lg border border-line bg-surface px-3.5 py-3 text-left hover:bg-paper"
                >
                  <span className="flex items-center justify-between gap-2">
                    <span
                      className={`rounded px-1.5 py-0.5 font-display text-sm font-semibold leading-none ${
                        diff <= 1 ? "bg-ink text-surface" : "bg-paper text-ink"
                      }`}
                    >
                      {dDayLabel(diff)}
                    </span>
                    <span className="font-display text-sm text-ink-soft">
                      {m}.{d} ({weekday}){e.time ? ` ${e.time}` : ""}
                    </span>
                  </span>
                  <span className="mt-2 line-clamp-2 text-sm font-bold leading-snug">{e.title}</span>
                  <span className="mt-auto flex items-center gap-1.5 pt-2 text-xs text-ink-soft">
                    <span className={`h-2 w-2 shrink-0 rounded-full ${HEAT_BG[e.importance]}`} aria-hidden />
                    {COUNTRY_LABEL[e.country]} {e.category}
                    {!e.confirmed && " (예상)"}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      )}
    </section>
  );
}
