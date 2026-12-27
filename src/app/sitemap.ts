import type { MetadataRoute } from "next";
import { getAllMonthEvents } from "@/lib/events";
import { SITE_URL } from "@/lib/site";

/** /sitemap.xml: 검색엔진에 알려줄 페이지 목록 */
export default function sitemap(): MetadataRoute.Sitemap {
  // 첫 화면은 데이터가 마지막으로 갱신된 시각을 수정일로 알려줘요
  const lastDataUpdate = getAllMonthEvents()
    .map((m) => m.updatedAt)
    .filter((v): v is string => Boolean(v))
    .sort()
    .pop();

  return [
    {
      url: SITE_URL,
      lastModified: lastDataUpdate ? new Date(lastDataUpdate) : undefined,
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: `${SITE_URL}/themes`,
      changeFrequency: "daily",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/schedule/2027`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/terms`,
      changeFrequency: "monthly",
      priority: 0.6,
    },
  ];
}
