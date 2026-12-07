import { connection } from "next/server";
import { Suspense } from "react";
import { CalendarApp } from "@/components/CalendarApp";
import { CalendarSkeleton } from "@/components/CalendarSkeleton";
import { SiteHeader } from "@/components/SiteHeader";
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

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

/** 첫 화면: 오늘(한국시간)이 속한 달. 공유 링크(?d=YYYY-MM-DD)면 그 날짜를 열어요. */
export default function Home({ searchParams }: { searchParams: SearchParams }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {/* 상단 바는 기다리는 영역 밖에 둬서, 다른 페이지에서 돌아올 때도 그대로 있어요 */}
      <SiteHeader />
      {/* 오늘 날짜를 서버에서 계산하는 동안 같은 자리에 뼈대를 먼저 보여줘요 (빈 화면 깜빡임 방지) */}
      <Suspense fallback={<CalendarSkeleton />}>
        <CurrentMonth searchParams={searchParams} />
      </Suspense>
    </>
  );
}

async function CurrentMonth({ searchParams }: { searchParams: SearchParams }) {
  // 날짜는 요청 시점에 계산해야 해서, 미리 만들어 두지 않고 접속할 때 그려요.
  await connection();
  const today = todayInKorea();
  const months = getAllMonthEvents();
  // 공유 링크: 날짜 모양이 맞고 그 달 소식이 있을 때만 써요
  const { d } = await searchParams;
  const shared = typeof d === "string" && /^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(d) && months.some((m) => m.month === d.slice(0, 7)) ? d : undefined;
  return (
    <CalendarApp
      initialMonth={shared ? shared.slice(0, 7) : getMonthForToday(today)}
      initialDate={shared}
      today={today}
      months={months}
    />
  );
}
