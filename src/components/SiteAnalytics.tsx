"use client";

import { Analytics } from "@vercel/analytics/next";

/** 이 브라우저는 방문 집계에서 빼요 (localStorage 에 표시) */
const OPT_OUT_KEY = "va-disable";

/**
 * 주소에 ?analytics=off 를 붙여 한 번 들어오면 이 브라우저는 집계에서 빠지고,
 * ?analytics=on 으로 들어오면 다시 집계돼요.
 */
function syncOptOutFromUrl() {
  try {
    const value = new URLSearchParams(window.location.search).get("analytics");
    if (value === "off") localStorage.setItem(OPT_OUT_KEY, "1");
    if (value === "on") localStorage.removeItem(OPT_OUT_KEY);
  } catch {
    // 저장소를 쓸 수 없는 환경이면 평소대로 집계해요
  }
}

function isOptedOut(): boolean {
  try {
    return localStorage.getItem(OPT_OUT_KEY) === "1";
  } catch {
    return false;
  }
}

/** Vercel 방문자 집계. 본인 브라우저 방문은 보내지 않아요. */
export function SiteAnalytics() {
  return (
    <Analytics
      beforeSend={(event) => {
        syncOptOutFromUrl();
        return isOptedOut() ? null : event;
      }}
    />
  );
}
