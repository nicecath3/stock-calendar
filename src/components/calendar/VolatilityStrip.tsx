"use client";

import { useRef, useState } from "react";
import { IMPORTANCE_LABEL, toDateKey } from "@/lib/month";
import type { MarketEvent } from "@/types/event";
import { HEAT_BG, heatMark, heatScore, isClosedDay, maxImportance } from "./heat";

interface Props {
  month: string;
  monthNumber: number;
  daysInMonth: number;
  firstWeekday: number;
  eventsByDate: Map<string, MarketEvent[]>;
  activeDate: string;
  today: string | null;
  onSelect: (date: string) => void;
  /** 화면을 움직이지 않고 날짜만 바꿔요 (휴대폰에서 막대를 훑을 때) */
  onPreview: (date: string) => void;
}

const MAX_SCORE = 7;
const LABELED_DAYS = new Set([1, 5, 10, 15, 20, 25]);
const WEEKDAY = ["일", "월", "화", "수", "목", "금", "토"];

/** "12.10 (목)" */
function shortDate(date: string) {
  const [y, m, d] = date.split("-").map(Number);
  return `${m}.${d} (${WEEKDAY[new Date(Date.UTC(y, m - 1, d)).getUTCDay()]})`;
}

/** 막대 위 안내: "12.10 (목) · FOMC 금리 결정 외 3개" */
function barSummary(date: string, listed: MarketEvent[]) {
  if (listed.length === 0) return `${shortDate(date)} · 일정 없음`;
  return `${shortDate(date)} · ${listed[0].title}${listed.length > 1 ? ` 외 ${listed.length - 1}개` : ""}`;
}

export function VolatilityStrip({
  month,
  monthNumber,
  daysInMonth,
  eventsByDate,
  activeDate,
  today,
  onSelect,
  onPreview,
}: Props) {
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const barsRef = useRef<HTMLDivElement>(null);
  // 휴대폰: 막대가 좁아서, 손가락으로 옆으로 훑으면 손가락 아래 날짜가 골라져요
  const scrub = useRef<{ moved: boolean; date: string | null } | null>(null);
  // 훑는 동안 손가락 위에 띄우는 말풍선 (손가락이 막대를 가려서)
  const [bubble, setBubble] = useState<string | null>(null);
  const activeDay = Number(activeDate.slice(8, 10));
  const listedOn = (date: string) => (eventsByDate.get(date) ?? []).filter((e) => e.category !== "휴장");

  const dateAt = (clientX: number) => {
    const rect = barsRef.current?.getBoundingClientRect();
    if (!rect) return null;
    const ratio = Math.min(0.999, Math.max(0, (clientX - rect.left) / rect.width));
    return toDateKey(month, Math.floor(ratio * daysInMonth) + 1);
  };

  return (
    <section aria-labelledby="strip-title" className="mt-6 sm:mt-8">
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
        <div>
          <h2 id="strip-title" className="text-base font-bold">
            변동성 지도
          </h2>
          <p className="mt-0.5 text-xs text-ink-soft">막대가 높을수록 큰 일정이 몰린 날이에요</p>
        </div>
        <ul className="flex gap-4 text-xs text-ink-soft" aria-label="막대 색 설명">
          {([1, 2, 3] as const).map((level) => (
            <li key={level} className="flex items-center gap-1.5">
              <span className={`h-2.5 w-2.5 rounded-sm ${HEAT_BG[level]}`} />
              {IMPORTANCE_LABEL[level]}
            </li>
          ))}
          <li className="flex items-center gap-1.5">
            <span className="closed-day h-2.5 w-2.5 rounded-sm ring-1 ring-inset ring-line" />
            휴장
          </li>
        </ul>
      </div>

      <div
        ref={barsRef}
        className="relative mt-3 flex h-24 touch-pan-y items-end gap-[2px] border-b-2 border-ink pt-6 sm:h-40 sm:gap-1 lg:h-28"
        onPointerDown={(e) => {
          if (e.pointerType !== "touch") return;
          scrub.current = { moved: false, date: null };
        }}
        onPointerMove={(e) => {
          if (e.pointerType !== "touch" || !scrub.current) return;
          const date = dateAt(e.clientX);
          if (!date || date === scrub.current.date) return;
          scrub.current = { moved: true, date };
          setBubble(date);
          onPreview(date);
        }}
        onPointerUp={() => {
          // 훑다가 손을 떼면 그 날의 상세로 이동해요 (그냥 누른 건 버튼 클릭이 처리해요)
          const s = scrub.current;
          scrub.current = null;
          setBubble(null);
          if (s?.moved && s.date) onSelect(s.date);
        }}
        onPointerCancel={() => {
          scrub.current = null;
          setBubble(null);
        }}
      >
        {bubble && (
          <span
            aria-hidden
            className="pointer-events-none absolute -top-9 z-20 max-w-[16rem] -translate-x-1/2 truncate whitespace-nowrap rounded-md bg-ink px-2 py-1 text-xs font-medium text-surface"
            style={{
              // 화면 끝에서 잘리지 않게 가운데 쪽으로 붙여요
              left: `clamp(6rem, ${((Number(bubble.slice(8, 10)) - 0.5) / daysInMonth) * 100}%, calc(100% - 6rem))`,
            }}
          >
            {barSummary(bubble, listedOn(bubble))}
          </span>
        )}
        {days.map((day) => {
          const date = toDateKey(month, day);
          const events = eventsByDate.get(date) ?? [];
          const listed = events.filter((e) => e.category !== "휴장");
          const score = heatScore(events);
          const level = maxImportance(listed);
          const closed = isClosedDay(events);
          const selected = date === activeDate;
          const past = today !== null && date < today;
          const height = score === 0 ? 0 : Math.max(14, (Math.min(score, MAX_SCORE) / MAX_SCORE) * 100);

          return (
            <button
              key={day}
              type="button"
              onClick={() => onSelect(date)}
              // 캘린더가 같은 일을 해서 키보드 Tab 에서는 빼요 (마우스·터치용 지름길)
              tabIndex={-1}
              aria-pressed={selected}
              // 마우스를 올리면 그날 가장 큰 일정을 알려줘요
              title={barSummary(date, listed)}
              aria-label={`${monthNumber}월 ${day}일, 일정 ${listed.length}개${level ? `, ${IMPORTANCE_LABEL[level]}` : ""}${closed ? ", 휴장" : ""}`}
              className={`group relative flex h-full min-w-0 flex-1 flex-col justify-end rounded-t-sm ${
                selected ? "" : "hover:bg-ink/5"
              }`}
            >
              {level && (
                <span
                  // 지난 날은 테두리만: 앞으로 올 날이 먼저 보이게
                  className={`block w-full rounded-t-sm ${heatMark(level, past)} ${past ? "border-b-0" : ""}`}
                  style={{ height: `${height}%` }}
                />
              )}
              {/* 고른 날: 바닥선 아래 진한 표시 */}
              {selected && <span className="absolute inset-x-0 -bottom-[7px] h-[3px] rounded-full bg-ink" aria-hidden />}
              {date === today && (
                <span className="absolute -top-5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-ink px-1 py-px text-[11px] font-medium leading-tight text-surface">
                  오늘
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* 날짜 줄: 휴장일은 막대가 아니라 여기에 옅은 칸으로 표시해요 */}
      <div className="mt-2.5 flex gap-[2px] sm:gap-1" aria-hidden>
        {days.map((day) => {
          const date = toDateKey(month, day);
          const closed = isClosedDay(eventsByDate.get(date) ?? []);
          // 휴대폰: 고른 날 바로 옆의 기본 숫자는 숨겨서 "1011"처럼 붙어 보이지 않게
          const labeled =
            date === activeDate || ((LABELED_DAYS.has(day) || day === daysInMonth) && Math.abs(day - activeDay) > 1);
          return (
            <span
              key={day}
              className={`min-w-0 flex-1 rounded-sm py-0.5 text-center font-display text-[11px] leading-none sm:text-xs ${
                closed ? "closed-day ring-1 ring-inset ring-line" : ""
              } ${date === activeDate || closed ? "font-semibold text-ink" : "text-ink-soft"}`}
            >
              {/* 휴대폰에서는 몇몇 날짜만 숫자를 보여줘요 (휴장 칸은 그대로 보여요) */}
              <span className={labeled ? "" : "invisible sm:visible"}>{day}</span>
            </span>
          );
        })}
      </div>
    </section>
  );
}
