/** 화면을 다시 그린 뒤 포커스를 돌려줄 곳 */
export type FocusTarget = "prev" | "next" | "today" | "title" | "grid" | "detail" | "detail-prev" | "detail-next";

const TARGET_ID: Record<Exclude<FocusTarget, "grid">, string> = {
  prev: "month-nav-prev",
  next: "month-nav-next",
  today: "month-nav-today",
  title: "month-title",
  detail: "detail-title",
  "detail-prev": "detail-prev",
  "detail-next": "detail-next",
};

/** 다시 그린 뒤 FocusTarget 에 해당하는 요소로 포커스를 옮겨요 */
export function restoreFocus(target: FocusTarget, activeDate: string) {
  const el =
    target === "grid"
      ? document.querySelector<HTMLElement>(`#calendar-grid [data-date="${activeDate}"]`)
      : document.getElementById(TARGET_ID[target]);
  // 비활성 버튼(첫 달·마지막 달)에는 포커스가 안 가니 가까운 제목으로
  const fallback = target.startsWith("detail") ? "detail-title" : "month-title";
  const usable = el && !(el instanceof HTMLButtonElement && el.disabled) ? el : document.getElementById(fallback);
  // 상세 쪽은 화면에 보이도록 스크롤을 허용해요
  usable?.focus({ preventScroll: !(target === "grid" || target.startsWith("detail")) });
}
