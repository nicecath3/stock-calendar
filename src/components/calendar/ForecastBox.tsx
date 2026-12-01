import type { MarketForecast } from "@/types/event";

/** 상세 카드 안에 들어가는 "시장 예상" 영역 */
export function ForecastBox({ forecast }: { forecast: MarketForecast }) {
  const { metric, consensus, previous, actual, probabilities, source, asOf } = forecast;
  const hasNumbers = consensus !== undefined || previous !== undefined || actual !== undefined;
  const top = probabilities?.length ? Math.max(...probabilities.map((p) => p.percent)) : null;

  return (
    <div className="mt-3 rounded-lg bg-paper px-3 py-2.5">
      <p className="flex items-baseline justify-between gap-2 text-xs">
        <span className="font-bold text-ink">시장 예상</span>
        {metric && <span className="truncate text-ink-soft">{metric}</span>}
      </p>

      {probabilities && probabilities.length > 0 && (
        <ul className="mt-2 flex flex-col gap-1.5">
          {probabilities.map((p) => {
            const isTop = p.percent === top;
            return (
              <li key={p.label} className="grid grid-cols-[5.5rem_1fr_2.75rem] items-center gap-2 text-xs">
                <span className={isTop ? "font-medium text-ink" : "text-ink-soft"}>{p.label}</span>
                <span className="h-1.5 overflow-hidden rounded-full bg-line" aria-hidden>
                  <span
                    className={`block h-full rounded-full ${isTop ? "bg-ink" : "bg-ink-soft/50"}`}
                    style={{ width: `${Math.max(0, Math.min(100, p.percent))}%` }}
                  />
                </span>
                <span className={`text-right font-display text-sm ${isTop ? "font-semibold text-ink" : "text-ink-soft"}`}>
                  {p.percent}%
                </span>
              </li>
            );
          })}
        </ul>
      )}

      {hasNumbers && (
        <dl className="mt-2 grid grid-cols-3 gap-2 text-center">
          {/* 실제 값이 나오면 실제 칸을, 아니면 예상 칸을 강조 */}
          <Stat label="예상" value={consensus} strong={!actual} />
          <Stat label="이전" value={previous} />
          <Stat label="실제" value={actual} placeholder="발표 전" strong={!!actual} highlight={!!actual} />
        </dl>
      )}

      {(source || asOf) && (
        <p className="mt-2 text-[11px] text-ink-soft">
          {source}
          {source && asOf ? ", " : ""}
          {asOf && `${Number(asOf.slice(5, 7))}월 ${Number(asOf.slice(8, 10))}일 기준`}
        </p>
      )}
    </div>
  );
}

function Stat({
  label,
  value,
  strong,
  highlight,
  placeholder = "-",
}: {
  label: string;
  value?: string;
  strong?: boolean;
  highlight?: boolean;
  placeholder?: string;
}) {
  return (
    <div className={`rounded-md bg-surface px-1 py-1.5 ${highlight ? "ring-1 ring-ink" : ""}`}>
      <dt className="text-[11px] text-ink-soft">{label}</dt>
      <dd
        className={`mt-0.5 font-display text-base leading-tight ${
          value ? (strong ? "font-semibold text-ink" : "text-ink") : "text-sm text-ink-soft"
        }`}
      >
        {value ?? placeholder}
      </dd>
    </div>
  );
}
