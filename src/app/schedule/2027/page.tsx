import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import {
  BOK,
  CPI,
  EXPIRY,
  FOMC,
  KR_HOLIDAYS,
  SOURCES,
  US_HOLIDAYS,
  YEAR,
  type AnnualItem,
} from "@/data/annual/2027";
import { HEAT_BG } from "@/components/calendar/heat";
import Link from "next/link";
import { getAllMonthEvents } from "@/lib/events";
import { SITE_NAME } from "@/lib/site";
import type { Importance } from "@/types/event";

const PATH = `/schedule/${YEAR}`;
const TITLE = `${YEAR}년 증시 일정 총정리: FOMC·네 마녀의 날·휴장일`;
const DESCRIPTION = `${YEAR}년 FOMC, 한국은행 금통위, 선물·옵션 만기일(네 마녀의 날), 미국 CPI 발표일, 한국·미국 증시 휴장일을 한국시간 기준으로 한 페이지에 정리했어요.`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [`${YEAR} FOMC 일정`, `${YEAR} 네 마녀의 날`, `${YEAR} 증시 휴장일`, `${YEAR} 선물옵션 만기일`, `${YEAR} 금통위 일정`, `${YEAR} CPI 발표일`],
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

/** 날짜: 숫자는 숫자 글꼴로 "1.14 (목)" */
function DateLabel({ date }: { date: string }) {
  const d = new Date(`${date}T00:00:00Z`);
  return (
    <span className="whitespace-nowrap">
      <span className="font-display text-[1.05em] font-semibold tabular-nums">
        {d.getUTCMonth() + 1}.{d.getUTCDate()}
      </span>{" "}
      <span className="text-ink-soft">({WEEKDAY[d.getUTCDay()]})</span>
    </span>
  );
}

// ── 1년 지도와 겹치는 날: 큰 일정을 한 줄로 모아요 ──

interface Mark {
  date: string;
  label: string;
  importance: Importance;
}

const MARKS: Mark[] = [
  ...FOMC.map((it) => ({ date: it.date, label: it.time ? "FOMC" : "FOMC 전략 회의", importance: (it.time ? 3 : 2) as Importance })),
  ...BOK.map((it) => ({ date: it.date, label: "금통위", importance: 3 as Importance })),
  ...CPI.map((it) => ({ date: it.date, label: "미국 CPI", importance: 3 as Importance })),
  ...EXPIRY.flatMap((r) => [
    { date: r.kr, label: r.quarterly ? "한국 네 마녀의 날" : "한국 만기", importance: (r.quarterly ? 3 : 1) as Importance },
    { date: r.us, label: r.quarterly ? "미국 네 마녀의 날" : "미국 만기", importance: (r.quarterly ? 3 : 1) as Importance },
  ]),
].sort((a, b) => a.date.localeCompare(b.date) || b.importance - a.importance);

/** 큰 일정이 다른 일정(만기일 포함)이나 한국 휴장일과 같은 날 겹치는 날 */
const CLASHES = (() => {
  const byDate = new Map<string, string[]>();
  const bigDates = new Set(MARKS.filter((m) => m.importance >= 2).map((m) => m.date));
  for (const m of MARKS) {
    if (!bigDates.has(m.date)) continue;
    byDate.set(m.date, [...(byDate.get(m.date) ?? []), m.label]);
  }
  const rows: { date: string; labels: string[] }[] = [];
  for (const [date, labels] of byDate) {
    const holiday = KR_HOLIDAYS.find((h) => h.date === date);
    const all = holiday ? [...labels, `한국 휴장 (${holiday.label})`] : labels;
    if (all.length >= 2) rows.push({ date, labels: all });
  }
  return rows.sort((a, b) => a.date.localeCompare(b.date));
})();

const SECTIONS = [
  { id: "fomc", label: "FOMC" },
  { id: "bok", label: "금통위" },
  { id: "expiry", label: "만기일" },
  { id: "cpi", label: "미국 CPI" },
  { id: "holiday", label: "휴장일" },
];

export default function Annual2027Page() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-6 sm:px-6 sm:py-10">
        <h1 className="text-3xl font-bold sm:text-4xl">{YEAR}년 증시 일정 총정리</h1>
        <p className="mt-3 max-w-prose text-sm leading-relaxed text-ink-soft sm:text-base">
          시장이 크게 움직일 수 있는 1년치 큰 일정을 모았어요. 시각은 모두 <strong className="font-semibold text-ink">한국시간</strong>이고,
          미국 서머타임(3/14~11/6)에는 미국 발표가 한국시간으로 1시간 앞당겨져요 (예: CPI 22:30 → 21:30).
        </p>

        <nav aria-label="일정 종류 바로가기" className="mt-5 flex flex-wrap gap-1.5">
          {SECTIONS.map((s) => (
            <a key={s.id} href={`#${s.id}`} className="rounded-full border border-line px-3 py-1.5 text-sm font-medium hover:bg-surface">
              {s.label}
            </a>
          ))}
        </nav>

        <YearMap />

        {CLASHES.length > 0 && (
          <section aria-labelledby="clash-title" className="mt-8">
            <h2 id="clash-title" className="text-base font-bold">
              일정이 겹치는 날
            </h2>
            <p className="mt-1 mb-3 text-sm text-ink-soft">큰 일정이 같은 날 몰리면 하루 변동성이 더 커질 수 있어요.</p>
            <ul className="overflow-hidden rounded-lg border border-line bg-surface">
              {CLASHES.map((c) => (
                <li key={c.date} className="flex items-baseline gap-3 border-b border-line px-4 py-2.5 text-sm last:border-0">
                  <span className="w-20 shrink-0">
                    <DateLabel date={c.date} />
                  </span>
                  <span className="min-w-0 flex-1">{c.labels.join(" · ")}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        <Section
          id="fomc"
          title="FOMC 금리 결정"
          desc="미국 연준이 기준금리를 정하는 회의예요. 둘째 날 발표가 한국시간으로 다음 날 새벽에 나와요. 10월 회의는 정책 전략만 논의하고 금리는 결정하지 않아요."
        >
          <ItemTable items={FOMC} importance={3} />
        </Section>

        <Section id="bok" title="한국은행 금통위 (기준금리 결정)" desc="한국 기준금리를 정하는 회의로, 1년에 8번 열려요. 결과는 보통 오전에 발표돼요.">
          <ItemTable items={BOK} importance={3} />
        </Section>

        <Section
          id="expiry"
          title="선물·옵션 만기일"
          desc="한국은 매달 둘째 목요일, 미국은 셋째 금요일이에요(휴장이면 하루 앞당겨요). 3·6·9·12월은 지수 선물·옵션이 함께 끝나는 '네 마녀의 날'이라 변동성이 특히 커요."
        >
          <div className="overflow-x-auto rounded-lg border border-line bg-surface">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-line text-xs text-ink-soft">
                <tr>
                  <th scope="col" className="px-3 py-2.5 font-medium sm:px-4">월</th>
                  <th scope="col" className="px-3 py-2.5 font-medium sm:px-4">한국</th>
                  <th scope="col" className="px-3 py-2.5 font-medium sm:px-4">미국</th>
                </tr>
              </thead>
              <tbody>
                {EXPIRY.map((r) => (
                  <tr key={r.month} className={`border-b border-line last:border-0 `}>
                    <th scope="row" className="whitespace-nowrap px-3 py-2.5 font-medium sm:px-4">
                      {r.month}월
                      {r.quarterly && (
                        <span className="mt-0.5 flex items-center gap-1 text-xs font-semibold text-ink sm:mt-0 sm:ml-2 sm:inline-flex">
                          <span className="h-2 w-2 rounded-full bg-heat-3" aria-hidden />
                          네 마녀의 날
                        </span>
                      )}
                    </th>
                    <td className="whitespace-nowrap px-3 py-2.5 tabular-nums sm:px-4"><DateLabel date={r.kr} /></td>
                    <td className="whitespace-nowrap px-3 py-2.5 tabular-nums sm:px-4"><DateLabel date={r.us} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-2 text-xs text-ink-soft">
            예: 5월 한국 만기는 둘째 목요일(13일)이 부처님오신날이라 12일, 6월 미국 만기는 셋째 금요일(18일)이 휴장이라 17일이에요.
          </p>
        </Section>

        <Section id="cpi" title="미국 소비자물가(CPI) 발표" desc="금리 전망을 바꾸는 가장 중요한 물가 지표예요. 전달 물가가 이 날 발표돼요.">
          <ItemTable items={CPI} importance={3} />
        </Section>

        <Section id="holiday" title="휴장일" desc="주말과 겹치는 공휴일은 빼고, 평일에 장이 쉬는 날만 정리했어요.">
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <h3 className="mb-2 font-bold">한국</h3>
              <ItemTable items={KR_HOLIDAYS} compact />
              <p className="mt-2 text-xs leading-relaxed text-ink-soft">
                {YEAR}년 공휴일 기준 예상이에요. 한국거래소 공식 공지가 나오면 다시 확인할게요.
              </p>
            </div>
            <div>
              <h3 className="mb-2 font-bold">미국 (현지 날짜)</h3>
              <ItemTable items={US_HOLIDAYS} compact />
              <p className="mt-2 text-xs leading-relaxed text-ink-soft">
                뉴욕증권거래소(NYSE) 공식 일정이에요. 미국 날짜 기준이라, 그날 밤(한국시간) 미국장이 열리지 않아요.
              </p>
            </div>
          </div>
        </Section>

        <section className="mt-14 border-t border-line pt-6">
          <h2 className="text-sm font-bold">출처</h2>
          <ul className="mt-2 flex flex-col gap-1 text-xs text-ink-soft">
            {SOURCES.map((s) => (
              <li key={s.url}>
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-ink">
                  {s.name}
                  <span className="sr-only"> (새 창)</span>
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs leading-relaxed text-ink-soft">
            일정은 기관 사정으로 바뀔 수 있어요. 바뀐 일정은 매일 밤 업데이트로 캘린더에 먼저 반영돼요.
          </p>
        </section>
      </main>
    </>
  );
}

function Section({ id, title, desc, children }: { id: string; title: string; desc: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="mt-12 scroll-mt-6">
      <h2 id={`${id}-title`} className="text-xl font-bold sm:text-2xl">
        {title}
      </h2>
      <p className="mt-1.5 mb-4 max-w-prose text-sm leading-relaxed text-ink-soft">{desc}</p>
      {children}
    </section>
  );
}

function ItemTable({ items, compact = false, importance }: { items: AnnualItem[]; compact?: boolean; importance?: Importance }) {
  return (
    <ul className="overflow-hidden rounded-lg border border-line bg-surface">
      {items.map((it) => (
        <li
          key={it.date + it.label}
          className={`flex items-baseline gap-3 border-b border-line last:border-0 ${compact ? "px-3 py-2 text-sm" : "px-4 py-2.5"}`}
        >
          <span className={`flex shrink-0 items-center gap-2 ${compact ? "w-20" : "w-24"}`}>
            {importance && (
              <span
                className={`h-2 w-2 shrink-0 rounded-full ${HEAT_BG[it.label.includes("전략") ? 2 : importance]}`}
                aria-hidden
              />
            )}
            <DateLabel date={it.date} />
          </span>
          <span className="min-w-0 flex-1">
            <span className={compact ? "" : "font-medium"}>{it.label}</span>
            {/* 휴대폰: 메모를 다음 줄에, 넓은 화면: 같은 줄에 */}
            {it.note && <span className="mt-0.5 block text-xs text-ink-soft sm:mt-0 sm:ml-1.5 sm:inline">{it.note}</span>}
          </span>
          {it.time && <span className="shrink-0 tabular-nums text-sm text-ink-soft">{it.time}</span>}
        </li>
      ))}
    </ul>
  );
}

/** 지도 칸에 쓰는 짧은 이름 */
const SHORT_LABEL: Record<string, string> = {
  FOMC: "FOMC",
  "FOMC 전략 회의": "FOMC 전략회의",
  금통위: "금통위",
  "미국 CPI": "CPI",
  "한국 네 마녀의 날": "네 마녀(한)",
  "미국 네 마녀의 날": "네 마녀(미)",
};

/** 1년 지도: 달마다 큰 일정을 점과 짧은 이름으로. 캘린더에 소식이 있는 달은 캘린더로 이어져요. */
function YearMap() {
  const calendarMonths = new Set(getAllMonthEvents().map((m) => m.month));
  return (
    <section aria-labelledby="map-title" className="mt-8">
      <h2 id="map-title" className="text-base font-bold">
        한눈에 보는 {YEAR}년
      </h2>
      <ol className="mt-3 grid grid-cols-2 gap-1.5 sm:grid-cols-4 lg:grid-cols-6">
        {Array.from({ length: 12 }, (_, i) => {
          const m = i + 1;
          const key = `${YEAR}-${String(m).padStart(2, "0")}`;
          const marks = MARKS.filter((k) => k.date.startsWith(key)).sort((a, b) => b.importance - a.importance);
          const notable = marks.filter((k) => k.importance >= 2);
          const names = [...new Set(notable.map((k) => SHORT_LABEL[k.label] ?? k.label))];
          const first = notable.map((k) => k.date).sort()[0];
          const body = (
            <>
              <span className="flex items-baseline justify-between gap-2">
                <span>
                  <span className="font-display text-xl font-semibold leading-none">{m}</span>
                  <span className="text-xs text-ink-soft">월</span>
                </span>
                <span className="flex flex-wrap justify-end gap-1" aria-hidden>
                  {marks.map((k) => (
                    <span key={k.date + k.label} className={`h-2 w-2 rounded-full ${HEAT_BG[k.importance]}`} />
                  ))}
                </span>
              </span>
              <span className="mt-1.5 block text-xs leading-snug text-ink-soft">{names.join(" · ")}</span>
            </>
          );
          return (
            <li key={m}>
              {first && calendarMonths.has(key) ? (
                <Link
                  href={`/?d=${first}`}
                  className="block h-full rounded-lg border border-line bg-surface px-2.5 py-2 hover:border-ink"
                  aria-label={`${m}월: ${names.join(", ")}. 캘린더에서 보기`}
                >
                  {body}
                  <span className="mt-1.5 flex items-center gap-0.5 text-xs font-medium text-ink" aria-hidden>
                    캘린더에서 보기
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M9 6l6 6-6 6" />
                    </svg>
                  </span>
                </Link>
              ) : (
                // 누를 수 없는 달은 종이를 깔지 않고 점선 괘선만: 링크 카드와 구분돼요
                <div className="h-full rounded-lg border border-dashed border-line px-2.5 py-2">
                  <span className="sr-only">
                    {m}월: {names.join(", ")}
                  </span>
                  <span aria-hidden>{body}</span>
                </div>
              )}
            </li>
          );
        })}
      </ol>
      <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-ink-soft" aria-label="점 색 설명">
        <li className="flex items-center gap-1.5"><span className={`h-2 w-2 rounded-full ${HEAT_BG[3]}`} />FOMC·금통위·CPI·네 마녀의 날</li>
        <li className="flex items-center gap-1.5"><span className={`h-2 w-2 rounded-full ${HEAT_BG[2]}`} />FOMC 전략 회의</li>
        <li className="flex items-center gap-1.5"><span className={`h-2 w-2 rounded-full ${HEAT_BG[1]}`} />매달 만기일</li>
      </ul>
    </section>
  );
}
