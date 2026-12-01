"use client";

import Link from "next/link";
import { useState } from "react";
import { findTerms } from "@/data/glossary";
import type { MarketEvent } from "@/types/event";

/** 일정 카드에 나온 용어를 칩으로 보여주고, 누르면 설명을 펼쳐요 */
export function TermChips({ event }: { event: MarketEvent }) {
  const terms = findTerms([event.title, event.summary, event.forecast?.metric ?? ""].join(" "));
  const [openId, setOpenId] = useState<string | null>(null);
  if (terms.length === 0) return null;
  const open = terms.find((t) => t.id === openId);

  return (
    <div className="mt-2.5">
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="flex items-center gap-1 text-xs font-medium text-ink-soft">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5v14z" />
          </svg>
          용어 풀이
        </span>
        {terms.map((t) => {
          const active = t.id === openId;
          return (
            <button
              key={t.id}
              type="button"
              aria-expanded={active}
              onClick={() => setOpenId(active ? null : t.id)}
              className={`rounded-full border px-2.5 py-1 text-xs font-medium ${
                active ? "border-ink bg-ink text-surface" : "border-ink-soft/40 bg-paper text-ink hover:border-ink"
              }`}
            >
              {t.term}
            </button>
          );
        })}
      </div>
      {open && (
        <div className="mt-2 rounded-lg border border-line bg-paper px-3 py-2.5 text-[13px] leading-relaxed text-ink">
          <p>{open.short}</p>
          <Link
            href={`/terms#${open.id}`}
            className="mt-1 inline-block font-medium text-ink-soft underline underline-offset-4 hover:text-ink"
          >
            용어 사전에서 더 보기
          </Link>
        </div>
      )}
    </div>
  );
}
