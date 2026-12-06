"use client";

import Link from "next/link";
import { useId, useState, useSyncExternalStore } from "react";
import type { GlossaryTerm } from "@/data/glossary";

export interface GlossaryGroup {
  title: string;
  terms: GlossaryTerm[];
}

/** 용어가 나오는 일정 (날짜순) */
export type TermEvents = Record<string, { date: string; title: string }[]>;

interface Props {
  groups: GlossaryGroup[];
  events: TermEvents;
}

const WEEKDAY = ["일", "월", "화", "수", "목", "금", "토"];
/** 검색 결과가 없을 때 권하는 낱말 */
const SUGGESTIONS = ["만기", "금리", "물가", "실적", "휴장"];

/** 오늘(한국시간). 서버에서 그릴 때는 모르니 null 이고, 브라우저에서만 다가오는 일정을 보여줘요. */
const subscribe = () => () => {};
const getToday = () => new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Seoul" }).format(new Date());
const getServerToday = () => null;

function matches(t: GlossaryTerm, query: string) {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  return [t.term, t.short, t.more ?? "", ...t.matches].some((text) => text.toLowerCase().includes(q));
}

/** 용어 사전: 검색, 묶음 바로가기, 용어 설명, 그 용어가 나오는 다가오는 일정 */
export function GlossaryBrowser({ groups, events }: Props) {
  const [query, setQuery] = useState("");
  const today = useSyncExternalStore(subscribe, getToday, getServerToday);
  const inputId = useId();

  const filtered = groups
    .map((g, i) => ({ ...g, anchor: `group-${i + 1}`, terms: g.terms.filter((t) => matches(t, query)) }))
    .filter((g) => g.terms.length > 0);
  const searching = query.trim() !== "";

  return (
    <>
      <div className="mt-6">
        <label htmlFor={inputId} className="text-sm font-bold">
          용어 찾기
        </label>
        <input
          id={inputId}
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="예: 만기, 금리, 사이드카"
          className="mt-1.5 h-11 w-full rounded-lg border border-line bg-surface px-3.5 text-base placeholder:text-ink-soft focus:border-ink"
        />
        <p className="mt-1.5 text-xs text-ink-soft empty:hidden" aria-live="polite">
          {searching ? `용어 ${filtered.reduce((n, g) => n + g.terms.length, 0)}개를 찾았어요` : ""}
        </p>
      </div>

      {!searching && (
        <nav aria-label="용어 바로가기" className="mt-6 flex flex-col gap-3">
          {filtered.map((g) => (
            <div key={g.title} className="flex flex-col gap-1.5 sm:flex-row sm:items-baseline sm:gap-3">
              <a
                href={`#${g.anchor}`}
                className="w-28 shrink-0 text-xs font-bold text-ink-soft underline decoration-dotted underline-offset-4 hover:text-ink hover:decoration-solid"
              >
                {g.title}
              </a>
              <div className="flex flex-wrap gap-1.5">
                {g.terms.map((t) => (
                  <a
                    key={t.id}
                    href={`#${t.id}`}
                    className="rounded-full border border-line px-3 py-1.5 text-xs font-medium hover:bg-surface"
                  >
                    {t.term}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </nav>
      )}

      {filtered.length === 0 && (
        <p className="mt-8 rounded-lg border border-dashed border-line px-4 py-4 text-sm text-ink-soft">
          &lsquo;{query.trim()}&rsquo;에 맞는 용어가 없어요. 이런 낱말로 찾아보세요.
          <span className="mt-3 flex flex-wrap gap-1.5">
            {SUGGESTIONS.map((word) => (
              <button
                key={word}
                type="button"
                onClick={() => setQuery(word)}
                className="rounded-full border border-line bg-surface px-3 py-1.5 text-xs font-medium text-ink hover:border-ink"
              >
                {word}
              </button>
            ))}
          </span>
        </p>
      )}

      {filtered.map((g) => (
        <section key={g.title} id={g.anchor} aria-labelledby={`${g.anchor}-title`} className="mt-12 scroll-mt-6">
          <h2 id={`${g.anchor}-title`} className="text-xl font-bold sm:text-2xl">
            {g.title}
          </h2>
          <dl className="mt-4 flex flex-col gap-4">
            {g.terms.map((t) => {
              const next = today ? events[t.id]?.find((e) => e.date >= today) : undefined;
              return (
                <div
                  key={t.id}
                  id={t.id}
                  className="scroll-mt-6 rounded-lg border border-line bg-surface px-5 py-4 target:border-ink target:ring-1 target:ring-ink"
                >
                  <dt className="text-lg font-bold">{t.term}</dt>
                  <dd className="mt-1.5 max-w-prose text-[15px] leading-relaxed">{t.short}</dd>
                  {t.more && <dd className="mt-2 max-w-prose text-sm leading-relaxed text-ink-soft">{t.more}</dd>}
                  {next && (
                    <dd className="mt-3">
                      <Link
                        href={`/?d=${next.date}`}
                        className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-paper px-3 py-2 text-sm hover:bg-line/60"
                      >
                        <span className="shrink-0 whitespace-nowrap text-xs text-ink-soft">다가오는 일정</span>
                        <span className="font-display font-semibold">
                          {Number(next.date.slice(5, 7))}.{Number(next.date.slice(8, 10))}
                        </span>
                        <span className="text-ink-soft">({WEEKDAY[new Date(`${next.date}T00:00:00Z`).getUTCDay()]})</span>
                        <span className="line-clamp-1 font-medium">{next.title}</span>
                      </Link>
                    </dd>
                  )}
                </div>
              );
            })}
          </dl>
        </section>
      ))}
    </>
  );
}
