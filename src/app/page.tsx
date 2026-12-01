import { connection } from "next/server";
import { Suspense } from "react";
import { CalendarApp } from "@/components/CalendarApp";
import { getAllMonthEvents, getMonthForToday } from "@/lib/events";
import { todayInKorea } from "@/lib/month";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";

/** 검색엔진에 사이트 이름·설명을 알려주는 구조화 데이터 */
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE_NAME,
  alternateName: "한국·미국 증시 일정 캘린더",
  url: SITE_URL,
  description: SITE_DESCRIPTION,
  inLanguage: "ko-KR",
};

/** 첫 화면: 오늘(한국시간)이 속한 달 */
export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Suspense fallback={<main className="mx-auto min-h-screen w-full max-w-7xl flex-1" aria-busy />}>
        <CurrentMonth />
      </Suspense>
    </>
  );
}

async function CurrentMonth() {
  // 날짜는 요청 시점에 계산해야 해서, 미리 만들어 두지 않고 접속할 때 그려요.
  await connection();
  const today = todayInKorea();
  return <CalendarApp initialMonth={getMonthForToday(today)} today={today} months={getAllMonthEvents()} />;
}
