import type { MarketForecast } from "@/types/event";

/** 예상치가 이 날보다 오래되면 흐리게 보여주고 경고를 먼저 보여줘요 */
const STALE_DAYS = 7;
/** 이보다 오래되면 숫자는 접어 두고 눌러야 보여요 */
const VERY_STALE_DAYS = 14;

function daysBetween(from: string, to: string) {
  return Math.round((Date.parse(to) - Date.parse(from)) / 86_400_000);
}

/** 상세 카드 안에 들어가는 "시장 예상" 영역 */
export function ForecastBox({ forecast, today }: { forecast: MarketForecast; today: string | null }) {
  const { metric, consensus, previous, actual, probabilities, source, asOf } = forecast;
  const age = asOf && today && !actual ? daysBetween(asOf, today) : 0;
  const stale = age > STALE_DAYS;
  const hasNumbers = consensus !== undefined || previous !== undefined || actual !== undefined;
  const top = probabilities?.length ? Math.max(...probabilities.map((p) => p.percent)) : null;

  const probabilityList = probabilities && probabilities.length > 0 && (
    <ul className="mt-2 flex flex-col gap-1.5">
      {probabilities.map((p) => {
        // 오래된 값은 가장 높은 확률도 강조하지 않아요
        const isTop = p.percent === top && !stale;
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
  );

  return (
    <div className="mt-3 rounded-lg bg-paper px-3 py-2.5">
      <p className="flex items-baseline justify-between gap-2 text-xs">
        <span className="font-bold text-ink">시장 예상</span>
        {metric && <span className="truncate text-ink-soft">{metric}</span>}
      </p>

      {/* 오래된 값: 경고를 먼저 보여줘요 (신호색은 중요도에만 써서, 여기는 먹색 시계 아이콘) */}
      {stale && (
        <p className="mt-2 flex items-center gap-1.5 text-xs font-medium text-ink">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden className="shrink-0">
            <circle cx="12" cy="12" r="9" />
            <path d="M12 7v5l3 2" />
          </svg>
          {age}일 전 값이라 지금 예상과 다를 수 있어요
        </p>
      )}

      {age > VERY_STALE_DAYS && probabilityList ? (
        <details className="mt-1.5 text-xs text-ink-soft">
          <summary className="cursor-pointer py-1 underline underline-offset-2 hover:text-ink">지난 예상 보기</summary>
          {probabilityList}
        </details>
      ) : (
        probabilityList
      )}

      {hasNumbers && (
        <dl className="mt-2 grid grid-cols-3 gap-2 text-center">
          {/* 실제 값이 나오면 실제 칸을, 아니면 예상 칸을 강조 */}
          <Stat label="예상" value={consensus} strong={!actual && !stale} />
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
