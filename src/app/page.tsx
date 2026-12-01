import { connection } from "next/server";
import { Suspense } from "react";
import { CalendarApp } from "@/components/CalendarApp";
import { getAllMonthEvents, getMonthForToday } from "@/lib/events";
import { todayInKorea } from "@/lib/month";

/** 첫 화면: 오늘(한국시간)이 속한 달 */
export default function Home() {
  return (
    <Suspense fallback={<main className="mx-auto min-h-screen w-full max-w-7xl flex-1" aria-busy />}>
      <CurrentMonth />
    </Suspense>
  );
}

async function CurrentMonth() {
  // 날짜는 요청 시점에 계산해야 해서, 미리 만들어 두지 않고 접속할 때 그려요.
  await connection();
  const today = todayInKorea();
  return <CalendarApp initialMonth={getMonthForToday(today)} today={today} months={getAllMonthEvents()} />;
}
