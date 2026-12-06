"use client";

import { useState } from "react";
import { COUNTRY_LABEL, IMPORTANCE_LABEL } from "@/lib/month";
import { scrollBehavior } from "@/lib/scroll";
import type { EventCategory, MarketEvent } from "@/types/event";
import { ForecastBox } from "./ForecastBox";
import { HEAT_BG } from "./heat";
import { ResultBox } from "./ResultBox";
import { TermChips } from "./TermChips";

interface Props {
  date: string;
  events: MarketEvent[];
  /** 오늘(한국시간). 브라우저에서 계산되기 전에는 null */
  today: string | null;
  /** 고른 날에 일정이 없을 때 안내할 다음 일정 날짜 */
  nextEvent?: { date: string; count: number };
  /** 소식이 있는 달 (전날·다음날 버튼이 넘어갈 수 있는지) */
  availableMonths: string[];
  /** 그 날짜의 상세로 이동하고 상세 제목에 포커스 ("다음 일정" 버튼) */
  onSelect: (date: string) => void;
  /** 전날·다음날로 (누른 버튼에 포커스가 남아요) */
  onStep: (date: string, button: "detail-prev" | "detail-next") => void;
}

/** 지나간 뒤 결과를 보여줄 만한 일정 종류 */
const RESULT_CATEGORIES: EventCategory[] = ["금리", "경제지표", "실적", "정치", "정책"];

/** 시각이 정해진 발표인데 아직 시각을 모르는 종류 (종일 일정과 구분해요) */
const TIMED_CATEGORIES: EventCategory[] = ["금리", "경제지표", "실적"];

const WEEKDAY_NAMES = ["일요일", "월요일", "화요일", "수요일", "목요일", "금요일", "토요일"];
const WEEKDAY_SHORT = ["일", "월", "화", "수", "목", "금", "토"];

function timeLabel(e: MarketEvent) {
  if (e.time) return e.time;
  if (!TIMED_CATEGORIES.includes(e.category)) return "종일";
  // 정확한 시각은 몰라도 설명에 시간대가 있으면 함께 보여줘요 (예: 미국 실적은 한국시간 새벽)
  return e.summary.includes("새벽") ? "새벽 · 시각 미정" : "시각 미정";
}

function shiftDate(date: string, days: number): string {
  const [y, m, d] = date.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d + days)).toISOString().slice(0, 10);
}

export function DayDetail({ date, events, today, nextEvent, availableMonths, onSelect, onStep }: Props) {
  const [year, month, day] = date.split("-").map(Number);
  const weekday = WEEKDAY_NAMES[new Date(year, month - 1, day).getDay()];
  const isPast = today !== null && date < today;
  const prevDay = shiftDate(date, -1);
  const nextDay = shiftDate(date, 1);
  const [copyState, setCopyState] = useState<"idle" | "copied" | "failed">("idle");
  const listed = events.filter((e) => e.category !== "휴장");
  const onlyClosed = events.length > 0 && listed.length === 0;

  const copyLink = async () => {
    const link = `${window.location.origin}/?d=${date}`;
    try {
      await navigator.clipboard.writeText(link);
      setCopyState("copied");
    } catch {
      // 복사가 막힌 브라우저: 주소창에 링크를 띄우고, 직접 복사하라고 알려줘요
      window.history.replaceState(null, "", `/?d=${date}`);
      setCopyState("failed");
    }
  };

  /** 휴대폰: 상세에서 달력으로 돌아가요 */
  const backToCalendar = () => {
    document.getElementById("calendar-grid")?.scrollIntoView({ behavior: scrollBehavior(), block: "start" });
    document.querySelector<HTMLElement>(`#calendar-grid [data-date="${date}"]`)?.focus({ preventScroll: true });
  };

  return (
    // PC에서는 캘린더 높이에 맞추고, 일정 목록만 안에서 스크롤돼요.
    <section aria-labelledby="detail-title" className="flex flex-col lg:h-full">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h2 id="detail-title" tabIndex={-1} className="flex items-baseline gap-2 rounded-md">
            <span className="font-display text-3xl font-semibold leading-none">
              {month}.{day}
            </span>
            <span className="text-base font-medium text-ink-soft">{weekday}</span>
          </h2>
          {/* PC에서는 목록이 안쪽에서 스크롤되니, 몇 개인지 먼저 알려줘요 */}
          {listed.length > 1 && (
            <p className="mt-1 text-xs text-ink-soft">
              일정 <span className="font-display text-sm font-semibold text-ink">{listed.length}</span>개
            </p>
          )}
        </div>
        <div className="flex shrink-0 items-center gap-1">
          <IconButton label={copyState === "copied" ? "링크를 복사했어요" : "이 날 링크 복사"} onClick={copyLink}>
            {copyState === "copied" ? <path d="M5 12l5 5 9-10" /> : <path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" />}
          </IconButton>
          <IconButton
            id="detail-prev"
            label="전날"
            onClick={() => onStep(prevDay, "detail-prev")}
            disabled={!availableMonths.includes(prevDay.slice(0, 7))}
          >
            <path d="M15 18l-6-6 6-6" />
          </IconButton>
          <IconButton
            id="detail-next"
            label="다음날"
            onClick={() => onStep(nextDay, "detail-next")}
            disabled={!availableMonths.includes(nextDay.slice(0, 7))}
          >
            <path d="M9 6l6 6-6 6" />
          </IconButton>
        </div>
      </div>
      <p role="status" className="text-xs text-ink-soft empty:hidden">
        {copyState === "copied" && "링크를 복사했어요."}
        {copyState === "failed" && "복사가 막혀 있어요. 주소창에 띄운 링크를 직접 복사해 주세요."}
      </p>

      {events.length === 0 ? (
        <div className="mt-4 rounded-lg border border-dashed border-line px-4 py-4 text-sm leading-relaxed text-ink-soft">
          <p>{date === today ? "오늘은" : "이 날은"} 등록된 일정이 없어요.</p>
          {nextEvent && <NextEventButton next={nextEvent} onSelect={onSelect} />}
        </div>
      ) : (
        <ol
          tabIndex={0}
          aria-label="이 날 일정 목록, 변동성이 큰 순서"
          className={`mt-4 flex flex-col gap-3 lg:min-h-0 lg:overflow-y-auto lg:rounded-lg lg:pr-1.5 lg:[scrollbar-width:thin] ${
            // 휴장뿐인 날은 늘리지 않아 아래 "다음 일정" 버튼이 바로 붙어요. 일정이 많으면 아래를 흐려 더 있다는 걸 알려요
            onlyClosed ? "" : "lg:flex-1"
          } ${listed.length >= 3 ? "lg:[mask-image:linear-gradient(to_bottom,black_88%,transparent)] lg:pb-6" : ""}`}
        >
          {events.map((e) => (
            <li
              key={e.id}
              className="shrink-0 rounded-lg border border-line bg-surface px-4 py-3.5"
            >
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-ink-soft">
                <span className="font-display text-sm font-semibold text-ink">{timeLabel(e)}</span>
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
              {e.forecast && <ForecastBox forecast={e.forecast} today={today} />}
              {!e.confirmed && !isPast && (
                <p className="mt-2 inline-block rounded border border-dashed border-ink-soft/50 px-1.5 py-0.5 text-[11px] text-ink-soft">
                  예상 일정 · 공식 발표 전이에요
                </p>
              )}
            </li>
          ))}
        </ol>
      )}

      {onlyClosed && nextEvent && (
        <NextEventButton next={nextEvent} onSelect={onSelect} />
      )}

      <div className="mt-3 flex shrink-0 items-center justify-between gap-3">
        <p className="text-xs text-ink-soft">시각은 모두 한국시간 기준이에요.</p>
        {/* 휴대폰: 상세는 달력 아래에 있어서, 달력으로 돌아가는 버튼을 둬요 */}
        <button
          type="button"
          onClick={backToCalendar}
          className="flex h-10 shrink-0 items-center gap-1 rounded-lg border border-line bg-surface px-3 text-sm font-medium hover:border-ink lg:hidden"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M6 15l6-6 6 6" />
          </svg>
          달력으로
        </button>
      </div>
    </section>
  );
}

function NextEventButton({ next, onSelect }: { next: { date: string; count: number }; onSelect: (date: string) => void }) {
  const [y, m, d] = next.date.split("-").map(Number);
  const wd = WEEKDAY_SHORT[new Date(y, m - 1, d).getDay()];
  return (
    <button
      type="button"
      onClick={() => onSelect(next.date)}
      className="mt-3 flex w-full items-center justify-between gap-3 rounded-lg border border-line bg-surface px-3.5 py-3 text-left text-sm text-ink hover:border-ink"
    >
      <span>
        다음 일정 <span className="font-display text-base font-semibold">{m}.{d}</span> ({wd}) · {next.count}개
      </span>
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M9 6l6 6-6 6" />
      </svg>
    </button>
  );
}

function IconButton({
  id,
  label,
  onClick,
  disabled = false,
  children,
}: {
  id?: string;
  label: string;
  onClick: () => void;
  disabled?: boolean;
  children: React.ReactNode;
}) {
  return (
    <button
      id={id}
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      title={label}
      className="flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-surface text-ink hover:border-ink disabled:text-ink-soft/40 disabled:hover:border-line"
    >
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        {children}
      </svg>
    </button>
  );
}
