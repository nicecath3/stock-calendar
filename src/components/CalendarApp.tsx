"use client";

import { useEffect, useMemo, useState } from "react";
import type { FocusTarget } from "@/components/calendar/focus";
import { MonthCalendar, type NextEvent } from "@/components/calendar/MonthCalendar";
import { SiteHeader } from "@/components/SiteHeader";
import { UpcomingStrip } from "@/components/UpcomingStrip";
import type { MonthEvents } from "@/types/event";

interface Props {
  /** 처음 보여줄 달 (접속한 날의 달, 또는 주소의 ?d= 날짜의 달) */
  initialMonth: string;
  /** 주소에 ?d=YYYY-MM-DD 가 있으면 그 날짜를 처음부터 골라 둬요 */
  initialDate?: string;
  /** 오늘 (한국시간, YYYY-MM-DD). 서버에서 접속 시점에 계산해요. */
  today: string;
  /** 소식이 있는 모든 달의 데이터 */
  months: MonthEvents[];
}

const formatUpdatedAt = new Intl.DateTimeFormat("ko-KR", {
  timeZone: "Asia/Seoul",
  month: "long",
  day: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

/**
 * 보고 있는 달은 주소(URL)가 아니라 화면 상태로만 기억해요.
 * 그래서 새로고침하면 항상 이번 달로 돌아가요. 공유용 링크(?d=날짜)로 들어온 경우만 그 날짜를 열어요.
 */
export function CalendarApp({ initialMonth, initialDate, today, months }: Props) {
  const [view, setView] = useState<{ month: string; focusDate?: string; focus?: FocusTarget; seq: number }>({
    month: initialMonth,
    focusDate: initialDate,
    seq: 0,
  });
  // 달이 바뀌면 화면 낭독기에 알려줘요
  const [announcement, setAnnouncement] = useState("");

  // 공유 링크(?d=)로 들어왔으면 그 날짜를 연 뒤 주소에서는 지워요. 새로고침하면 이번 달로 돌아가요.
  useEffect(() => {
    if (window.location.search.includes("d=")) window.history.replaceState(null, "", "/");
  }, []);
  const { month } = view;
  const data = months.find((m) => m.month === month) ?? { month, updatedAt: null, events: [] };
  const availableMonths = months.map((m) => m.month);

  const go = (month: string, focusDate?: string, focus?: FocusTarget) => {
    setView((v) => ({ month, focusDate, focus, seq: v.seq + 1 }));
    setAnnouncement(`${month.slice(0, 4)}년 ${Number(month.slice(5))}월로 이동했어요`);
  };

  /** 그 날짜로 이동 ("다가오는 큰 일정" 카드, 다른 달로 넘어가는 버튼·키) */
  const jumpTo = (date: string, focus?: FocusTarget) => go(date.slice(0, 7), date, focus);

  /** 모든 달에서, 이 날짜 뒤의 첫 일정 (휴장만 있는 날은 건너뛰어요) */
  const eventDates = useMemo(() => {
    const counts = new Map<string, number>();
    for (const e of months.flatMap((m) => m.events)) {
      if (e.category === "휴장") continue;
      counts.set(e.date, (counts.get(e.date) ?? 0) + 1);
    }
    return [...counts].sort(([a], [b]) => a.localeCompare(b));
  }, [months]);
  const findNextEvent = (after: string): NextEvent | undefined => {
    const found = eventDates.find(([date]) => date > after);
    return found && { date: found[0], count: found[1] };
  };

  return (
    <>
    <SiteHeader />
    <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 sm:py-10 lg:px-8">
      {/* 달이 바뀌거나 카드로 이동하면 선택한 날짜를 새로 시작 */}
      <MonthCalendar
        key={`${month}:${view.seq}`}
        data={data}
        availableMonths={availableMonths}
        today={today}
        initialDate={view.focusDate}
        focusOnMount={view.focus}
        onMonthChange={(m, focus) => go(m, undefined, focus)}
        onJump={jumpTo}
        findNextEvent={findNextEvent}
      >
        <UpcomingStrip months={months} today={today} onPick={(date) => jumpTo(date, "detail")} awayFromToday={month !== today.slice(0, 7)} />
      </MonthCalendar>
      <p className="sr-only" aria-live="polite">
        {announcement}
      </p>

      <footer className="mt-12 border-t border-line pt-5 text-xs leading-relaxed text-ink-soft">
        <p>
          {data.updatedAt ? `마지막 업데이트 ${formatUpdatedAt.format(new Date(data.updatedAt))}. ` : ""}
          매일 밤 새 소식을 모아 고쳐요.
        </p>
        <p className="mt-1">일정은 발표 기관 사정으로 바뀔 수 있어요. 투자 판단은 본인 책임이에요.</p>
      </footer>
    </main>
    </>
  );
}
