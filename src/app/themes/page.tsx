import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { SITE_NAME } from "@/lib/site";
import { getHeatmap } from "@/lib/themes";

const PATH = "/themes";
const TITLE = "국내 증시 테마별 등락률 히트맵";
const DESCRIPTION = "반도체, 2차전지, 방산, 바이오 등 국내 증시 테마 30개의 하루 평균 등락률과 거래대금을 한눈에 비교해요.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["테마주", "테마별 등락률", "증시 히트맵", "국내 증시 테마", "업종 등락률"],
  alternates: { canonical: PATH },
  openGraph: {
    siteName: SITE_NAME,
    title: `${TITLE} | ${SITE_NAME}`,
    description: DESCRIPTION,
    url: PATH,
    locale: "ko_KR",
    type: "website",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: `${SITE_NAME}: 한국·미국 증시 일정` }],
  },
};

const WEEKDAY = ["일", "월", "화", "수", "목", "금", "토"];

/** 색 단계: 0.5% 안쪽은 보합, 1.5%·3% 를 넘을 때마다 진해져요 */
const LEGEND = [
  { label: "-3%", className: "bg-down-3" },
  { label: "-1.5%", className: "bg-down-2" },
  { label: "-0.5%", className: "bg-down-1" },
  { label: "보합", className: "bg-surface" },
  { label: "+0.5%", className: "bg-up-1" },
  { label: "+1.5%", className: "bg-up-2" },
  { label: "+3%", className: "bg-up-3" },
];

function tileColor(change: number) {
  const size = Math.abs(change);
  if (size < 0.5) return "bg-surface text-ink";
  const up = change > 0;
  if (size < 1.5) return up ? "bg-up-1 text-ink" : "bg-down-1 text-ink";
  if (size < 3) return up ? "bg-up-2 text-ink" : "bg-down-2 text-ink";
  return up ? "bg-up-3 text-white" : "bg-down-3 text-white";
}

function formatChange(change: number) {
  return `${change > 0 ? "+" : ""}${change.toFixed(2)}%`;
}

function formatValue(won: number) {
  const eok = Math.round(won / 1e8);
  return eok >= 10_000 ? `${(eok / 10_000).toFixed(1)}조` : `${eok.toLocaleString("ko-KR")}억`;
}

export default async function ThemesPage() {
  const { date, themes } = await getHeatmap();
  const [, month, day] = date.split("-").map(Number);
  const weekday = WEEKDAY[new Date(`${date}T00:00:00Z`).getUTCDay()];
  const up = themes.filter((t) => t.change > 0).length;
  const down = themes.filter((t) => t.change < 0).length;

  return (
    <>
      <SiteHeader />
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-6 sm:px-6 sm:py-10">
        <h1 className="text-3xl font-bold sm:text-4xl">테마 히트맵</h1>
        <p className="mt-3 max-w-prose text-sm leading-relaxed text-ink-soft sm:text-base">
          국내 증시 테마 {themes.length}개가 하루 동안 얼마나 움직였는지 많이 오른 순서로 보여줘요. 테마를 누르면 어떤 종목이 들어 있는지 볼 수 있어요.
        </p>

        <div className="mt-6 flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
          <p className="text-sm">
            <strong className="font-bold">
              <span className="font-display text-xl font-semibold">
                {month}.{day}
              </span>{" "}
              ({weekday}) 종가 기준
            </strong>
            <span className="ml-2 text-ink-soft">
              오른 테마 {up}개 · 내린 테마 {down}개
            </span>
          </p>
          <ul aria-label="색 설명" className="flex w-full text-center text-[11px] text-ink-soft sm:w-auto">
            {LEGEND.map((l) => (
              <li key={l.label} className="min-w-0 flex-1 sm:w-14 sm:flex-none">
                <span className={`block h-2.5 border-y border-line ${l.className}`} />
                <span className="mt-1 block whitespace-nowrap">{l.label}</span>
              </li>
            ))}
          </ul>
        </div>

        <ul aria-label="테마별 평균 등락률" className="mt-4 grid grid-cols-2 gap-1.5 min-[480px]:grid-cols-3 md:grid-cols-5">
          {themes.map((t) => (
            <li key={t.id}>
              <a
                href={`#${t.id}`}
                className={`flex h-full min-h-24 flex-col justify-between rounded-lg border border-line px-3 py-2.5 hover:border-ink ${tileColor(t.change)}`}
              >
                <span className="text-sm font-bold leading-snug">{t.name}</span>
                <span className="mt-2 flex flex-wrap items-baseline justify-between gap-x-2">
                  <span className="font-display text-2xl font-semibold leading-none">{formatChange(t.change)}</span>
                  <span className="text-xs">
                    <span className="sr-only">거래대금 </span>
                    {formatValue(t.value)}
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-2 text-xs text-ink-soft">오른쪽 아래 숫자는 테마 종목들의 하루 거래대금 합계예요.</p>

        <section aria-labelledby="members-title" className="mt-12">
          <h2 id="members-title" className="text-xl font-bold sm:text-2xl">
            테마에 들어 있는 종목
          </h2>
          <p className="mt-1.5 mb-4 max-w-prose text-sm leading-relaxed text-ink-soft">
            테마는 증시 캘린더가 직접 나눴고, 한 종목은 한 테마에만 넣었어요. 등락률은 종목 크기와 상관없이 똑같이 평균 낸 값이에요.
          </p>
          <ul className="overflow-hidden rounded-lg border border-line bg-surface">
            {themes.map((t) => (
              <li key={t.id} id={t.id} className="scroll-mt-6 border-b border-line px-4 py-3.5 last:border-0 target:bg-paper sm:flex sm:gap-6">
                <div className="flex items-baseline justify-between gap-3 sm:w-64 sm:shrink-0">
                  <h3 className="font-bold">{t.name}</h3>
                  <span className="font-display text-lg font-semibold leading-none">{formatChange(t.change)}</span>
                </div>
                <div className="mt-1.5 min-w-0 text-sm sm:mt-0">
                  <p className="leading-relaxed">{t.stocks.join(", ")}</p>
                  <p className="mt-1 text-xs text-ink-soft">
                    상승 {t.up} · 하락 {t.down}
                    {t.count > t.up + t.down && ` · 보합 ${t.count - t.up - t.down}`} · 거래대금 {formatValue(t.value)}
                    {t.count < t.stocks.length && ` · 거래가 멈춘 ${t.stocks.length - t.count}종목은 뺐어요`}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <footer className="mt-12 border-t border-line pt-5 text-xs leading-relaxed text-ink-soft">
          <p>
            출처:{" "}
            <a
              href="https://www.data.go.kr/data/15094808/openapi.do"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 hover:text-ink"
            >
              금융위원회(공공데이터포털)
              <span className="sr-only"> (새 창)</span>
            </a>
            . 주식시세정보를 테마별로 계산했어요. 시세는 다음 영업일 오후에 들어와서 하루 늦어요.
          </p>
          <p className="mt-1">투자 권유가 아니에요. 투자 판단은 본인 책임이에요.</p>
        </footer>
      </main>
    </>
  );
}
