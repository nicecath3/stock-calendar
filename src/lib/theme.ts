export type Theme = "dark" | "light";
export const THEME_STORAGE_KEY = "theme";

/**
 * 화면이 그려지기 전에 저장된 테마를 적용하는 스크립트.
 * 저장된 값이 없으면 라이트 모드가 기본이에요.
 */
export const themeInitScript = `(function(){try{var t=localStorage.getItem("${THEME_STORAGE_KEY}");document.documentElement.dataset.theme=t==="dark"?"dark":"light";}catch(e){}})();`;
