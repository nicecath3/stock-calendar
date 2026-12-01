import { COUNTRY_LABEL, IMPORTANCE_LABEL } from "@/lib/month";
import type { EventCategory, MarketEvent } from "@/types/event";
import { ForecastBox } from "./ForecastBox";
import { HEAT_BG, HEAT_BORDER } from "./heat";
import { ResultBox } from "./ResultBox";
import { TermChips } from "./TermChips";

interface Props {
  date: string;
  events: MarketEvent[];
  /** 오늘(한국시간). 브라우저에서 계산되기 전에는 null */
  today: string | null;
}

/** 지나간 뒤 결과를 보여줄 만한 일정 종류 */
const RESULT_CATEGORIES: EventCategory[] = ["금리", "경제지표", "실적", "정치", "정책"];

const WEEKDAY_NAMES = ["일요일", "월요일", "화요일", "수요일", "목요일", "금요일", "토요일"];

export function DayDetail({ date, events, today }: Props) {
  const [year, month, day] = date.split("-").map(Number);
  const weekday = WEEKDAY_NAMES[new Date(year, month - 1, day).getDay()];
  const isPast = today !== null && date < today;

  return (
    // PC에서는 캘린더 높이에 맞추고, 일정 목록만 안에서 스크롤돼요.
    <section aria-live="polite" aria-labelledby="detail-title" className="flex flex-col lg:h-full">

      <h2 id="detail-title" className="flex items-baseline gap-2">
        <span className="font-display text-3xl font-semibold leading-none">
          {month}.{day}
        </span>
        <span className="text-base font-medium text-ink-soft">{weekday}</span>
      </h2>

      {events.length === 0 ? (
        <p className="mt-4 rounded-lg border border-dashed border-line px-4 py-6 text-sm leading-relaxed text-ink-soft">
          이 날은 등록된 일정이 없어요.
        </p>
      ) : (
        <ol
          tabIndex={0}
          aria-label="이 날 일정 목록"
          className="mt-4 flex flex-col gap-3 lg:min-h-0 lg:flex-1 lg:overflow-y-auto lg:rounded-lg lg:pr-1.5 lg:[scrollbar-width:thin]"
        >
          {events.map((e) => (
            <li
              key={e.id}
              className={`shrink-0 rounded-lg border border-line border-l-4 bg-surface px-4 py-3.5 ${HEAT_BORDER[e.importance]}`}
            >
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-ink-soft">
                <span className="font-display text-sm font-semibold text-ink">{e.time ?? "종일"}</span>
                <span className="rounded bg-paper px-1.5 py-0.5 font-medium text-ink">{COUNTRY_LABEL[e.country]}</span>
                <span>{e.category}</span>
                <span className="ml-auto flex items-center gap-1">
                  <span className={`h-2 w-2 rounded-full ${HEAT_BG[e.importance]}`} />
                  {IMPORTANCE_LABEL[e.importance]}
                </span>
              </div>
              <h3 className="mt-1.5 text-[15px] font-bold leading-snug">{e.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-ink-soft">{e.summary}</p>
              {/* 설명 바로 아래에 두어 스크롤하지 않아도 보이게 */}
              <TermChips event={e} />
              {e.result && <ResultBox result={e.result} />}
              {isPast && !e.result && RESULT_CATEGORIES.includes(e.category) && (
                <p className="mt-3 rounded-lg bg-paper px-3 py-2 text-xs text-ink-soft">
                  발표 결과를 아직 모으지 못했어요.
                </p>
              )}
              {e.forecast && <ForecastBox forecast={e.forecast} />}
              {(e.result?.sample || e.forecast?.sample) && (
                <p className="mt-2 inline-block rounded border border-dashed border-ink-soft/50 px-1.5 py-0.5 text-[11px] text-ink-soft">
                  예상·결과 숫자는 예시 값이에요. 자동 업데이트를 붙이면 실제 값으로 바뀌어요.
                </p>
              )}
              {!e.confirmed && !isPast && (
                <p className="mt-2 inline-block rounded border border-dashed border-ink-soft/50 px-1.5 py-0.5 text-[11px] text-ink-soft">
                  예상 일정이에요. 공식 발표 후 자동으로 고쳐져요.
                </p>
              )}
            </li>
          ))}
        </ol>
      )}

      <p className="mt-3 shrink-0 text-xs text-ink-soft">시각은 모두 한국시간 기준이에요.</p>
    </section>
  );
}
