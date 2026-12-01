"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { getMonthInfo, todayInKorea } from "@/lib/month";
import type { MarketEvent, MonthEvents } from "@/types/event";
import { ThemeToggle } from "@/components/ThemeToggle";
import { CalendarGrid } from "./CalendarGrid";
import { DayDetail } from "./DayDetail";
import { MonthPicker } from "./MonthPicker";
import { VolatilityStrip } from "./VolatilityStrip";

type Filter = "ALL" | "KR" | "US";

const FILTERS: { value: Filter; label: string }[] = [
  { value: "ALL", label: "전체" },
  { value: "KR", label: "한국" },
  { value: "US", label: "미국" },
];

const noopSubscribe = () => () => {};

interface MonthCalendarProps {
  data: MonthEvents;
  /** 소식이 있는 달 (YYYY-MM) */
  availableMonths: string[];
  /** 처음 선택해 둘 날짜 ("다가오는 큰 일정"에서 넘어온 경우) */
  initialDate?: string;
  /** 캘린더에서 다른 달을 골랐을 때 */
  onMonthChange: (month: string) => void;
}

export function MonthCalendar({ data, availableMonths, initialDate, onMonthChange }: MonthCalendarProps) {
  const { month: monthNumber, daysInMonth, firstWeekday } = getMonthInfo(data.month);
  const [filter, setFilter] = useState<Filter>("ALL");
  const [selected, setSelected] = useState<string | null>(initialDate ?? null);
  const detailRef = useRef<HTMLDivElement>(null);

  // 카드에서 넘어왔으면 그 날짜의 상세가 보이게 스크롤
  useEffect(() => {
    if (!initialDate) return;
    const mobile = window.matchMedia("(max-width: 1023px)").matches;
    detailRef.current?.scrollIntoView({ behavior: "smooth", block: mobile ? "start" : "center" });
  }, [initialDate]);

  // 서버에서는 '오늘'을 알 수 없으므로 브라우저에서만 계산해요.
  const today = useSyncExternalStore(noopSubscribe, todayInKorea, () => null);

  const eventsByDate = useMemo(() => {
    const map = new Map<string, MarketEvent[]>();
    for (const e of data.events) {
      if (filter !== "ALL" && e.country !== filter) continue;
      const list = map.get(e.date) ?? [];
      list.push(e);
      map.set(e.date, list);
    }
    return map;
  }, [data.events, filter]);

  const fallbackDate = today?.startsWith(data.month) ? today : (data.events[0]?.date ?? `${data.month}-01`);
  const activeDate = selected ?? fallbackDate;

  const handleSelect = (date: string) => {
    setSelected(date);
    // 모바일에서는 상세가 달력 아래에 있으니 그쪽으로 이동
    if (window.matchMedia("(max-width: 1023px)").matches) {
      detailRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const shared = {
    month: data.month,
    monthNumber,
    daysInMonth,
    firstWeekday,
    eventsByDate,
    activeDate,
    today,
    onSelect: handleSelect,
  };

  return (
    <>
      <header className="flex flex-wrap items-end justify-between gap-4">
        <MonthPicker month={data.month} availableMonths={availableMonths} onSelect={onMonthChange} />

        <div className="flex items-center gap-2">
        <div role="group" aria-label="시장 선택" className="flex rounded-lg border border-line bg-surface p-1">
          {FILTERS.map((f) => (
            <button
              key={f.value}
              type="button"
              onClick={() => setFilter(f.value)}
              aria-pressed={filter === f.value}
              className={`rounded-md px-3.5 py-1.5 text-sm font-medium transition-colors ${
                filter === f.value ? "bg-ink text-surface" : "text-ink-soft hover:text-ink"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
        <Link
          href="/terms"
          title="주식 용어 사전"
          className="flex h-[42px] items-center gap-1.5 rounded-lg border border-line bg-surface px-3 text-sm font-medium text-ink-soft hover:text-ink"
        >
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5v14z" />
            <path d="M8 7h8M8 11h6" />
          </svg>
          <span>
            용어<span className="hidden sm:inline"> 사전</span>
          </span>
        </Link>
        <ThemeToggle />
        </div>
      </header>

      <VolatilityStrip {...shared} />

      <div className="mt-6 grid gap-6 sm:mt-8 lg:grid-cols-[minmax(0,1fr)_19rem] xl:grid-cols-[minmax(0,1fr)_22rem] lg:gap-8">
        <CalendarGrid {...shared} />
        {/* PC: 상세 영역은 높이 계산에서 빠지고(absolute) 캘린더 높이만큼만 차지해요 */}
        <div ref={detailRef} className="scroll-mt-4 lg:relative">
          <div className="lg:absolute lg:inset-0">
            {/* 날짜가 바뀌면 목록 스크롤을 맨 위로 */}
            <DayDetail key={activeDate} date={activeDate} events={eventsByDate.get(activeDate) ?? []} today={today} />
          </div>
        </div>
      </div>
    </>
  );
}
