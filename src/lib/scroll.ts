/** 움직임 줄이기 설정을 켠 사람에게는 부드러운 스크롤 대신 바로 이동해요 */
export function scrollBehavior(): ScrollBehavior {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
}

/** 상세가 달력 아래에 있는 좁은 화면인지 */
export function isNarrow(): boolean {
  return window.matchMedia("(max-width: 1023px)").matches;
}
