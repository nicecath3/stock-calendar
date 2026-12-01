import type { EventResult } from "@/types/event";

const VS_LABEL: Record<NonNullable<EventResult["vsExpectation"]>, string> = {
  above: "예상보다 높음",
  inline: "예상 수준",
  below: "예상보다 낮음",
};

/** 지난 일정 카드에 들어가는 "발표 결과" 영역 */
export function ResultBox({ result }: { result: EventResult }) {
  return (
    <div className="mt-3 rounded-lg border border-ink/15 bg-paper px-3 py-2.5">
      <p className="flex items-center justify-between gap-2 text-xs">
        <span className="font-bold text-ink">발표 결과</span>
        {result.vsExpectation && (
          <span className="rounded bg-ink px-1.5 py-0.5 text-[11px] font-medium text-surface">
            {VS_LABEL[result.vsExpectation]}
          </span>
        )}
      </p>
      <p className="mt-1.5 text-sm font-bold leading-snug text-ink">{result.headline}</p>
      {result.marketReaction && (
        <p className="mt-1 text-xs leading-relaxed text-ink-soft">
          <span className="font-medium text-ink">시장 반응</span> {result.marketReaction}
        </p>
      )}
    </div>
  );
}
