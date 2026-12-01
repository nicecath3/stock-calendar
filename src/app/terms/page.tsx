import type { Metadata } from "next";
import Link from "next/link";
import { ThemeToggle } from "@/components/ThemeToggle";
import { GLOSSARY } from "@/data/glossary";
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

export default function TermsPage() {
  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-6 sm:px-6 sm:py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="flex items-center justify-between gap-4">
        <Link href="/" className="text-sm font-medium text-ink-soft underline underline-offset-4 hover:text-ink">
          캘린더로 돌아가기
        </Link>
        <ThemeToggle />
      </div>

      <h1 className="mt-8 text-3xl font-bold sm:text-4xl">주식 용어 사전</h1>
      <p className="mt-3 max-w-prose text-sm leading-relaxed text-ink-soft sm:text-base">
        증시 일정에 자주 나오는 용어를 쉽게 풀었어요. 캘린더 상세에서 용어를 누르면 이 페이지의 설명으로 이어져요.
      </p>

      <nav aria-label="용어 바로가기" className="mt-6 flex flex-wrap gap-1.5">
        {GLOSSARY.map((t) => (
          <a
            key={t.id}
            href={`#${t.id}`}
            className="rounded-full border border-line px-2.5 py-1 text-xs font-medium hover:bg-surface"
          >
            {t.term}
          </a>
        ))}
      </nav>

      <dl className="mt-10 flex flex-col gap-4">
        {GLOSSARY.map((t) => (
          <div
            key={t.id}
            id={t.id}
            className="scroll-mt-6 rounded-lg border border-line bg-surface px-5 py-4 target:border-ink target:ring-1 target:ring-ink"
          >
            <dt className="text-lg font-bold">{t.term}</dt>
            <dd className="mt-1.5 max-w-prose text-[15px] leading-relaxed">{t.short}</dd>
            {t.more && <dd className="mt-2 max-w-prose text-sm leading-relaxed text-ink-soft">{t.more}</dd>}
          </div>
        ))}
      </dl>
    </main>
  );
}
