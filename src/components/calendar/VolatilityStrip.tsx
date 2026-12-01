import { IMPORTANCE_LABEL, toDateKey } from "@/lib/month";
import type { MarketEvent } from "@/types/event";
import { HEAT_BG, heatScore, isClosedDay, maxImportance } from "./heat";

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

const MAX_SCORE = 7;
const LABELED_DAYS = new Set([1, 5, 10, 15, 20, 25]);

export function VolatilityStrip({
  month,
  monthNumber,
  daysInMonth,
  firstWeekday,
  eventsByDate,
  activeDate,
  today,
  onSelect,
}: Props) {
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  return (
    <section aria-labelledby="strip-title" className="mt-6 sm:mt-8">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
        <h2 id="strip-title" className="text-sm font-medium text-ink-soft">
          막대가 높을수록 큰 일정이 몰린 날이에요
        </h2>
        <ul className="flex gap-4 text-xs text-ink-soft" aria-label="막대 색 설명">
          {([1, 2, 3] as const).map((level) => (
            <li key={level} className="flex items-center gap-1.5">
              <span className={`h-2.5 w-2.5 rounded-sm ${HEAT_BG[level]}`} />
              {IMPORTANCE_LABEL[level]}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-3 flex h-32 items-end pt-6 sm:h-40 gap-[2px] border-b-2 border-ink sm:gap-1">
        {days.map((day) => {
          const date = toDateKey(month, day);
          const events = eventsByDate.get(date) ?? [];
          const score = heatScore(events);
          const level = maxImportance(events.filter((e) => e.category !== "휴장"));
          const closed = isClosedDay(events);
          const selected = date === activeDate;
          const height = score === 0 ? 0 : Math.max(14, (Math.min(score, MAX_SCORE) / MAX_SCORE) * 100);

          return (
            <button
              key={day}
              type="button"
              onClick={() => onSelect(date)}
              aria-pressed={selected}
              aria-label={`${monthNumber}월 ${day}일, 일정 ${events.length}개${level ? `, ${IMPORTANCE_LABEL[level]}` : ""}${closed ? ", 휴장" : ""}`}
              className={`group relative flex h-full min-w-0 flex-1 flex-col justify-end rounded-t-sm ${
                selected ? "bg-ink/10" : "hover:bg-ink/5"
              } ${closed ? "closed-hatch" : ""}`}
            >
              {level && (
                <span
                  className={`block w-full rounded-t-sm ${HEAT_BG[level]}`}
                  style={{ height: `${height}%` }}
                />
              )}
              {date === today && (
                <span className="absolute -top-5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-ink px-1 py-px text-[10px] font-medium leading-tight text-surface sm:text-[11px]">
                  오늘
                </span>
              )}
            </button>
          );
        })}
      </div>

      <div className="mt-1.5 flex gap-[2px] sm:gap-1" aria-hidden>
        {days.map((day) => {
          const weekday = (firstWeekday + day - 1) % 7;
          const weekend = weekday === 0 || weekday === 6;
          const date = toDateKey(month, day);
          return (
            <span
              key={day}
              className={`min-w-0 flex-1 text-center font-display text-[11px] leading-none sm:text-xs ${
                date === activeDate ? "font-semibold text-ink" : weekend ? "text-ink-soft/60" : "text-ink-soft"
              } ${LABELED_DAYS.has(day) || day === daysInMonth || date === activeDate ? "" : "invisible sm:visible"}`}
            >
              {day}
            </span>
          );
        })}
      </div>
    </section>
  );
}
