"use client";

import { useState } from "react";
import { MonthCalendar } from "@/components/calendar/MonthCalendar";
import { UpcomingStrip } from "@/components/UpcomingStrip";
import type { MonthEvents } from "@/types/event";

interface Props {
  /** 처음 보여줄 달 (접속한 날의 달) */
  initialMonth: string;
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
 * 그래서 새로고침하면 항상 이번 달로 돌아가고, 캘린더에서 고른 달은 그 화면에서만 유지돼요.
 */
export function CalendarApp({ initialMonth, today, months }: Props) {
  const [view, setView] = useState<{ month: string; focusDate?: string; seq: number }>({
    month: initialMonth,
    seq: 0,
  });
  const { month } = view;
  const data = months.find((m) => m.month === month) ?? { month, updatedAt: null, events: [] };
  const availableMonths = months.map((m) => m.month);

  /** "다가오는 큰 일정" 카드를 누르면 그 달·그 날짜로 이동 */
  const jumpTo = (date: string) =>
    setView((v) => ({ month: date.slice(0, 7), focusDate: date, seq: v.seq + 1 }));

  return (
    <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 sm:py-10 lg:px-8">
      {/* 서비스 소개: 검색엔진이 읽을 수 있는 글이 첫 화면에 있도록 */}
      <p className="mb-6 max-w-prose text-sm leading-relaxed text-ink-soft">
        <strong className="font-bold text-ink">증시 캘린더</strong>는 네 마녀의 날, FOMC, CPI 발표처럼 한국·미국
        증시를 흔들 수 있는 일정을 모아 매일 업데이트해요.
      </p>

      <UpcomingStrip months={months} today={today} onPick={jumpTo} />

      {/* 달이 바뀌거나 카드로 이동하면 선택한 날짜·필터를 새로 시작 */}
      <MonthCalendar
        key={`${month}:${view.seq}`}
        data={data}
        availableMonths={availableMonths}
        initialDate={view.focusDate}
        onMonthChange={(m) => setView((v) => ({ month: m, seq: v.seq + 1 }))}
      />

      <footer className="mt-12 border-t border-line pt-5 text-xs leading-relaxed text-ink-soft">
        <p>
          {data.updatedAt ? `마지막 업데이트 ${formatUpdatedAt.format(new Date(data.updatedAt))}. ` : ""}
          매일 00시(한국시간)에 새 소식을 모아 고쳐요.
        </p>
        <p className="mt-1">일정은 발표 기관 사정으로 바뀔 수 있어요. 투자 판단은 본인 책임이에요.</p>      </footer>
    </main>
  );
}
