import type { Metadata } from "next";
import { GlossaryBrowser, type TermEvents } from "@/components/GlossaryBrowser";
import { SiteHeader } from "@/components/SiteHeader";
import { GLOSSARY, GLOSSARY_GROUPS, type GlossaryTerm } from "@/data/glossary";
import { getAllMonthEvents } from "@/lib/events";
import { SITE_NAME, SITE_URL } from "@/lib/site";

const TITLE = "주식 용어 사전";
const DESCRIPTION =
  "네 마녀의 날, 사이드카, FOMC, 점도표, CPI, 증안펀드 등 증시 일정에 자주 나오는 용어를 쉽게 풀어 설명해요.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/terms" },
  // 공유할 때 첫 화면 정보가 아니라 이 페이지 정보가 뜨도록 따로 지정해요
  openGraph: {
    siteName: SITE_NAME,
    title: `${TITLE} | ${SITE_NAME}`,
    description: DESCRIPTION,
    url: "/terms",
    locale: "ko_KR",
    type: "website",
    // 공유 정보를 따로 지정하면 첫 화면 이미지를 물려받지 않아서, 같은 이미지를 직접 지정해요
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: `${SITE_NAME}: 한국·미국 증시 일정` }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${TITLE} | ${SITE_NAME}`,
    description: DESCRIPTION,
    images: ["/opengraph-image"],
  },
};

/** 검색엔진이 용어 목록을 이해하도록 넣는 구조화 데이터 */
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "DefinedTermSet",
  name: TITLE,
  url: `${SITE_URL}/terms`,
  hasDefinedTerm: GLOSSARY.map((t) => ({
    "@type": "DefinedTerm",
    name: t.term,
    description: [t.short, t.more].filter(Boolean).join(" "),
  })),
};

// 묶음마다 용어를 찾아 둬요 (묶음에 빠진 용어는 "기타"로)
const byId = new Map(GLOSSARY.map((t) => [t.id, t]));
const grouped = new Set(GLOSSARY_GROUPS.flatMap((g) => g.ids));
const GROUPS: { title: string; terms: GlossaryTerm[] }[] = [
  ...GLOSSARY_GROUPS.map((g) => ({ title: g.title, terms: g.ids.map((id) => byId.get(id)).filter((t): t is GlossaryTerm => Boolean(t)) })),
  { title: "기타", terms: GLOSSARY.filter((t) => !grouped.has(t.id)) },
].filter((g) => g.terms.length > 0);

/** 용어마다, 그 용어가 나오는 일정 (날짜순). 다가오는 것만 브라우저에서 골라 보여줘요. */
const TERM_EVENTS: TermEvents = (() => {
  const all = getAllMonthEvents()
    .flatMap((m) => m.events)
    .filter((e) => e.category !== "휴장")
    .sort((a, b) => a.date.localeCompare(b.date));
  return Object.fromEntries(
    GLOSSARY.map((t) => [
      t.id,
      all
        .filter((e) => t.matches.some((w) => e.title.includes(w) || e.summary.includes(w)))
        .map((e) => ({ date: e.date, title: e.title })),
    ]),
  );
})();

export default function TermsPage() {
  return (
    <>
    <SiteHeader />
    <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-6 sm:px-6 sm:py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <h1 className="text-3xl font-bold sm:text-4xl">주식 용어 사전</h1>
      <p className="mt-3 max-w-prose text-sm leading-relaxed text-ink-soft sm:text-base">
        증시 일정에 자주 나오는 용어를 쉽게 풀었어요. 캘린더 상세에서 용어를 누르면 이 페이지의 설명으로 이어지고, 설명 아래 다가오는 일정을 누르면 캘린더로 돌아가요.
      </p>

      <GlossaryBrowser groups={GROUPS} events={TERM_EVENTS} />
    </main>
    </>
  );
}
