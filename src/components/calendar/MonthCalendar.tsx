"use client";

import { type ReactNode, useEffect, useMemo, useRef, useState } from "react";
import { compareEvents, getMonthInfo } from "@/lib/month";
import { isNarrow, scrollBehavior } from "@/lib/scroll";
import type { MarketEvent, MonthEvents } from "@/types/event";
import { CalendarGrid } from "./CalendarGrid";
import { DayDetail } from "./DayDetail";
import { type FocusTarget, restoreFocus } from "./focus";
import { MonthNav } from "./MonthNav";
import { MonthPicker } from "./MonthPicker";
import { VolatilityStrip } from "./VolatilityStrip";

export interface NextEvent {
  date: string;
  count: number;
}

interface MonthCalendarProps {
  data: MonthEvents;
  /** 소식이 있는 달 (YYYY-MM) */
  availableMonths: string[];
  /** 오늘 (한국시간, YYYY-MM-DD). 서버가 접속 시점에 계산해서 넘겨줘요. */
  today: string;
  /** 월 제목 바로 아래에 넣을 내용 ("다가오는 큰 일정") */
  children?: ReactNode;
  /** 처음 선택해 둘 날짜 ("다가오는 큰 일정"·주소·다른 달에서 넘어온 경우) */
  initialDate?: string;
  /** 달이 바뀐 뒤 포커스를 돌려줄 곳 (키보드로 달을 바꾼 경우) */
  focusOnMount?: FocusTarget;
  /** 다른 달을 골랐을 때 */
  onMonthChange: (month: string, focus: FocusTarget) => void;
  /** 다른 달의 날짜로 넘어갈 때 */
  onJump: (date: string, focus: FocusTarget) => void;
  /** 이 날짜 뒤의 첫 일정 (모든 달에서 찾아요) */
  findNextEvent: (after: string) => NextEvent | undefined;
}

/** 하루 안의 일정 순서: 변동성이 큰 일정을 먼저, 같으면 시간순 */
function byImportance(a: MarketEvent, b: MarketEvent) {
  return b.importance - a.importance || compareEvents(a, b);
}

/** 화면 낭독기에 읽어줄 날짜 요약 한 줄 */
function daySummary(date: string, events: MarketEvent[]) {
  const [, m, d] = date.split("-").map(Number);
  const listed = events.filter((e) => e.category !== "휴장");
  if (listed.length === 0) return `${m}월 ${d}일, 일정 없음`;
  const rest = listed.length > 1 ? ` 외 ${listed.length - 1}개` : "";
  return `${m}월 ${d}일, 일정 ${listed.length}개, ${listed[0].title}${rest}`;
}

export function MonthCalendar({
  data,
  availableMonths,
  today,
  initialDate,
  focusOnMount,
  onMonthChange,
  onJump,
  findNextEvent,
  children,
}: MonthCalendarProps) {
  const { month: monthNumber, daysInMonth, firstWeekday } = getMonthInfo(data.month);
  const [selected, setSelected] = useState<string | null>(initialDate ?? null);
  const [announcement, setAnnouncement] = useState("");
  const detailRef = useRef<HTMLDivElement>(null);

  const eventsByDate = useMemo(() => {
    const map = new Map<string, MarketEvent[]>();
    for (const e of data.events) {
      const list = map.get(e.date) ?? [];
      list.push(e);
      map.set(e.date, list);
    }
    for (const list of map.values()) list.sort(byImportance);
    return map;
  }, [data.events]);

  // 서버와 브라우저가 같은 '오늘'을 쓰므로 첫 화면부터 오늘 날짜가 선택돼요 (깜빡임 없음)
  const fallbackDate = today.startsWith(data.month) ? today : (data.events[0]?.date ?? `${data.month}-01`);
  const activeDate = selected ?? fallbackDate;

  // 처음 그린 뒤 한 번만: 넘어온 날짜의 상세로 스크롤하고, 키보드로 왔으면 포커스를 돌려줘요
  const mountedDate = useRef(activeDate);
  useEffect(() => {
    if (focusOnMount) restoreFocus(focusOnMount, mountedDate.current);
    // 키보드로 달력 안에서 넘어온 경우에는 화면을 그대로 둬요
    if (!initialDate || focusOnMount === "grid") return;
    detailRef.current?.scrollIntoView({ behavior: scrollBehavior(), block: isNarrow() ? "start" : "center" });
  }, [initialDate, focusOnMount]);

  // 고른 날에 일정이 없으면, 그 뒤 첫 일정이 있는 날을 안내해요 (다음 달까지 찾아요)
  const nextEvent = findNextEvent(activeDate);

  /** 날짜만 바꿔요 (화면은 그대로) */
  const preview = (date: string) => {
    setSelected(date);
    setAnnouncement(daySummary(date, eventsByDate.get(date) ?? []));
  };

  const handleSelect = (date: string) => {
    if (!date.startsWith(data.month)) {
      onJump(date, "detail");
      return;
    }
    preview(date);
    requestAnimationFrame(() => {
      const detail = detailRef.current;
      if (!detail) return;
      // 모바일에서는 상세가 달력 아래에 있으니 그쪽으로 이동
      if (isNarrow()) {
        detail.scrollIntoView({ behavior: scrollBehavior(), block: "start" });
        return;
      }
      // PC: 화면이 낮아 상세가 거의 안 보이면, 보이는 만큼만 끌어올려요
      const top = detail.getBoundingClientRect().top;
      if (top > window.innerHeight * 0.6) detail.scrollIntoView({ behavior: scrollBehavior(), block: "nearest" });
    });
  };

  /** "다음 일정" 버튼: 그 날의 상세로 가고, 포커스는 상세 제목으로 */
  const goToDate = (date: string) => {
    if (!date.startsWith(data.month)) {
      onJump(date, "detail");
      return;
    }
    handleSelect(date);
    requestAnimationFrame(() => restoreFocus("detail", date));
  };

  /** 화살표 키로 달 밖으로 나가면: 그 달에 소식이 있을 때만 넘어가요 */
  const handleCross = (date: string) => {
    if (availableMonths.includes(date.slice(0, 7))) onJump(date, "grid");
  };

  /** 상세의 전날·다음날 버튼: 상세가 다시 그려져도 누른 버튼에 포커스가 남아요 */
  const stepDay = (date: string, button: "detail-prev" | "detail-next") => {
    if (!date.startsWith(data.month)) {
      onJump(date, button);
      return;
    }
    preview(date);
    requestAnimationFrame(() => restoreFocus(button, date));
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
        <MonthPicker month={data.month} availableMonths={availableMonths} onSelect={(m) => onMonthChange(m, "title")} />
        <MonthNav month={data.month} availableMonths={availableMonths} today={today} onSelect={onMonthChange} />
      </header>

      {children}

      <VolatilityStrip {...shared} onPreview={preview} />

      {/* 날짜를 옮길 때마다 짧은 요약만 읽어줘요 (상세 전체를 읽지 않게) */}
      <p className="sr-only" aria-live="polite">
        {announcement}
      </p>

      <div className="mt-6 grid gap-6 sm:mt-8 lg:grid-cols-[minmax(0,1fr)_19rem] xl:grid-cols-[minmax(0,1fr)_22rem] lg:gap-8">
        <CalendarGrid {...shared} onCross={handleCross} />
        {/* PC: 상세 영역은 높이 계산에서 빠지고(absolute) 캘린더 높이만큼만 차지해요 */}
        <div ref={detailRef} className="scroll-mt-4 lg:relative">
          <div className="lg:absolute lg:inset-0">
            {/* 날짜가 바뀌면 목록 스크롤을 맨 위로 */}
            <DayDetail
              key={activeDate}
              date={activeDate}
              events={eventsByDate.get(activeDate) ?? []}
              today={today}
              nextEvent={nextEvent}
              availableMonths={availableMonths}
              onSelect={goToDate}
              onStep={stepDay}
            />
          </div>
        </div>
      </div>
    </>
  );
}
