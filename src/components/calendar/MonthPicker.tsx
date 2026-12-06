"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { YEAR as ANNUAL_YEAR } from "@/data/annual/2027";

interface Props {
  /** 지금 보고 있는 달 (YYYY-MM) */
  month: string;
  /** 소식이 있는 달 (YYYY-MM). 이 달들만 고를 수 있어요. */
  availableMonths: string[];
  /** 달을 고르면 호출돼요 (주소는 바뀌지 않아요) */
  onSelect: (month: string) => void;
}

const MONTHS = Array.from({ length: 12 }, (_, i) => i + 1);

/** 제목을 누르면 열리는 년·월 선택 창 */
export function MonthPicker({ month, availableMonths, onSelect }: Props) {
  const [open, setOpen] = useState(false);
  const [viewYear, setViewYear] = useState(Number(month.slice(0, 4)));
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  const year = Number(month.slice(0, 4));
  const monthNumber = Number(month.slice(5));
  // 소식이 있는 해와 연간 일정이 있는 해만 넘겨볼 수 있어요 (중간에 빈 해가 있으면 건너뛰어요)
  const years = [...new Set([...availableMonths.map((m) => Number(m.slice(0, 4))), ANNUAL_YEAR])].sort((a, b) => a - b);
  const prevYear = years.filter((y) => y < viewYear).pop();
  const nextYear = years.find((y) => y > viewYear);

  // 바깥을 누르거나 Esc 를 누르면 닫기
  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      triggerRef.current?.focus();
    };
    // 열리면 지금 달(없으면 첫 버튼)로 포커스를 옮겨요
    const first =
      dialogRef.current?.querySelector<HTMLElement>("[aria-current]") ??
      dialogRef.current?.querySelector<HTMLElement>("button:not(:disabled)");
    first?.focus();
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  /** 해를 넘긴 뒤 누른 버튼이 비활성이 되면, 포커스를 그 해의 고를 수 있는 달(없으면 반대쪽 해 버튼)로 옮겨요 */
  const changeYear = (y: number, button: HTMLButtonElement) => {
    setViewYear(y);
    requestAnimationFrame(() => {
      if (!button.disabled) return;
      const target =
        dialogRef.current?.querySelector<HTMLElement>("[data-month]:not(:disabled)") ??
        dialogRef.current?.querySelector<HTMLElement>("[data-year-button]:not(:disabled)");
      target?.focus();
    });
  };

  const toggle = () => {
    if (!open) setViewYear(year);
    setOpen(!open);
  };

  return (
    <div ref={rootRef} className="relative">
      <h1 className="text-xl sm:text-2xl">
        <button
          ref={triggerRef}
          id="month-title"
          type="button"
          onClick={toggle}
          aria-expanded={open}
          aria-haspopup="dialog"
          className="group flex items-end gap-3 rounded-lg text-left"
        >
          <span aria-hidden className="font-display text-7xl font-semibold leading-[0.8] tracking-tight sm:text-8xl">
            {monthNumber}
          </span>
          <span className="pb-0.5">
            <span className="block text-sm text-ink-soft">{year}년</span>
            <span className="flex items-center gap-1.5 text-xl font-bold sm:text-2xl">
              {monthNumber}월 증시 일정
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden
                className={`text-ink-soft transition-transform group-hover:text-ink ${open ? "rotate-180" : ""}`}
              >
                <path d="M6 9l6 6 6-6" />
              </svg>
            </span>
          </span>
        </button>
      </h1>

      {open && (
        <div
          ref={dialogRef}
          role="dialog"
          aria-label="달 선택"
          // Tab 으로 창 밖에 나가면 닫아요
          onBlur={(e) => {
            // (창 안의 빈 곳을 누른 경우 relatedTarget 이 없어서 그대로 둬요)
            const next = e.relatedTarget as Node | null;
            if (next && !rootRef.current?.contains(next)) setOpen(false);
          }}
          className="absolute left-0 top-full z-30 mt-3 w-[17.5rem] rounded-xl border border-line bg-surface p-4 shadow-xl shadow-black/20"
        >
          <div className="flex items-center justify-between">
            <YearButton
              label="이전 해"
              direction="prev"
              disabled={prevYear === undefined}
              onClick={(e) => prevYear !== undefined && changeYear(prevYear, e.currentTarget)}
            />
            <span className="font-display text-lg font-semibold">{viewYear}년</span>
            <YearButton
              label="다음 해"
              direction="next"
              disabled={nextYear === undefined}
              onClick={(e) => nextYear !== undefined && changeYear(nextYear, e.currentTarget)}
            />
          </div>

          <p className="mt-2 text-xs text-ink-soft">회색 달은 아직 일정을 정리하지 않은 달이에요.</p>
          <div className="mt-2 grid grid-cols-4 gap-1.5">
            {MONTHS.map((m) => {
              const key = `${viewYear}-${String(m).padStart(2, "0")}`;
              const hasNews = availableMonths.includes(key);
              const current = key === month;
              const base = "flex h-11 items-center justify-center rounded-lg text-sm font-medium";

              // 소식이 없는 달은 회색으로 보이고 고를 수 없어요
              if (!hasNews) {
                return (
                  <button
                    key={m}
                    type="button"
                    disabled
                    title="아직 정리된 일정이 없는 달이에요"
                    className={`${base} cursor-not-allowed text-ink-soft/35`}
                  >
                    {m}월
                  </button>
                );
              }
              return (
                <button
                  key={m}
                  type="button"
                  data-month
                  aria-current={current ? "true" : undefined}
                  onClick={() => {
                    setOpen(false);
                    if (!current) onSelect(key);
                  }}
                  className={`${base} ${
                    current ? "bg-ink text-surface" : "text-ink hover:bg-paper"
                  }`}
                >
                  {m}월
                </button>
              );
            })}
          </div>

          {/* 아직 달력에 없는 달은 연간 일정에서 큰 일정을 먼저 볼 수 있어요 */}
          {viewYear === ANNUAL_YEAR && (
            <Link
              href={`/schedule/${ANNUAL_YEAR}`}
              className="mt-3 flex h-10 items-center justify-between rounded-lg border border-line px-3 text-sm font-medium hover:border-ink"
            >
              {ANNUAL_YEAR}년 연간 일정 보기
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M9 6l6 6-6 6" />
              </svg>
            </Link>
          )}
        </div>
      )}
    </div>
  );
}

function YearButton({
  label,
  direction,
  disabled,
  onClick,
}: {
  label: string;
  direction: "prev" | "next";
  disabled: boolean;
  onClick: (e: React.MouseEvent<HTMLButtonElement>) => void;
}) {
  return (
    <button
      type="button"
      data-year-button
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      className="flex h-8 w-8 items-center justify-center rounded-lg text-ink-soft hover:bg-paper hover:text-ink disabled:opacity-30 disabled:hover:bg-transparent"
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d={direction === "prev" ? "M15 18l-6-6 6-6" : "M9 6l6 6-6 6"} />
      </svg>
    </button>
  );
}
