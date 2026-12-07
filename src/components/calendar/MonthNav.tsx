import type { FocusTarget } from "./focus";

interface Props {
  /** 지금 보고 있는 달 (YYYY-MM) */
  month: string;
  /** 소식이 있는 달 (YYYY-MM) */
  availableMonths: string[];
  onSelect: (month: string, focus: FocusTarget) => void;
}

/** 월 제목 옆: 이전 달 · 다음 달 (소식이 있는 달만 오가요) */
export function MonthNav({ month, availableMonths, onSelect }: Props) {
  const sorted = [...availableMonths].sort();
  const prev = sorted.filter((m) => m < month).pop();
  const next = sorted.find((m) => m > month);

  return (
    <nav aria-label="달 이동" className="flex items-center gap-1.5">
      <StepButton label="이전 달" direction="prev" target={prev} onSelect={(m) => onSelect(m, "prev")} />
      <StepButton label="다음 달" direction="next" target={next} onSelect={(m) => onSelect(m, "next")} />
    </nav>
  );
}

function StepButton({
  label,
  direction,
  target,
  onSelect,
}: {
  label: string;
  direction: "prev" | "next";
  target?: string;
  onSelect: (month: string) => void;
}) {
  return (
    <button
      id={`month-nav-${direction}`}
      type="button"
      onClick={() => target && onSelect(target)}
      disabled={!target}
      aria-label={target ? `${label} (${Number(target.slice(5))}월)` : label}
      className="flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-surface text-ink hover:border-ink disabled:border-line disabled:text-ink-soft/40"
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d={direction === "prev" ? "M15 18l-6-6 6-6" : "M9 6l6 6-6 6"} />
      </svg>
    </button>
  );
}
