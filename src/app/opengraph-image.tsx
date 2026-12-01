import { cacheLife } from "next/cache";
import { ImageResponse } from "next/og";

// 카카오톡·SNS 등에 링크를 붙였을 때 뜨는 미리보기 이미지 (빌드할 때 한 번 만들어요)
export const alt = "증시 캘린더: 한국·미국 증시 일정";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const TITLE = "증시 캘린더";
const SUBHEAD = "한국·미국 증시 일정";
const SUBTITLE = "네 마녀의 날, FOMC, CPI까지 변동성 큰 날을 한눈에";
const TAGS = ["만기일", "금리 결정", "경제지표", "실적", "휴장일"];

// 하루하루 일정 무게를 막대로 표현한 장식 (실제 데이터가 아닌 모양)
const BARS = [2, 0, 0, 3, 0, 0, 0, 0, 0, 9, 4, 0, 0, 0, 0, 3, 0, 9, 0, 0, 0, 0, 0, 0, 1, 0, 0, 3, 0, 1, 0];
const HEAT = { low: "#5f6c7b", mid: "#f2b544", high: "#f2683a" };

/** 이미지에 들어가는 글자만 골라 Google Fonts 에서 받아와요 (한글 글꼴 전체는 너무 커서) */
async function fetchFont(weight: 400 | 700, text: string): Promise<string> {
  const css = await fetch(
    `https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+KR:wght@${weight}&text=${encodeURIComponent(text)}`,
  ).then((r) => r.text());
  const url = css.match(/src: url\((.+?)\) format\('(?:opentype|truetype)'\)/)?.[1];
  if (!url) throw new Error("미리보기 이미지용 글꼴을 찾지 못했어요");
  const data = await fetch(url).then((r) => r.arrayBuffer());
  return Buffer.from(data).toString("base64");
}

/**
 * 글꼴은 캐시해 둬요. Cache Components 에서는 캐시하지 않은 네트워크 요청이 있으면
 * 빌드 때 이미지를 미리 만들지 못하고 기다리기만 해요.
 */
async function loadFonts() {
  "use cache";
  cacheLife("max");
  const [bold, regular] = await Promise.all([
    fetchFont(700, TITLE + SUBHEAD),
    fetchFont(400, SUBTITLE + TAGS.join("")),
  ]);
  return { bold, regular };
}

export default async function OpengraphImage() {
  const fonts = await loadFonts();
  const bold = Buffer.from(fonts.bold, "base64");
  const regular = Buffer.from(fonts.regular, "base64");

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0f1721",
          color: "#e4e9ef",
          padding: "72px 80px 64px",
          fontFamily: "Plex",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 24 }}>
            <div style={{ fontSize: 92, fontWeight: 700, letterSpacing: -2 }}>{TITLE}</div>
            <div style={{ fontSize: 36, fontWeight: 700, color: "#8e9bab" }}>{SUBHEAD}</div>
          </div>
          <div style={{ marginTop: 18, fontSize: 32, color: "#8e9bab" }}>{SUBTITLE}</div>
          <div style={{ display: "flex", gap: 12, marginTop: 32 }}>
            {TAGS.map((t) => (
              <div
                key={t}
                style={{
                  display: "flex",
                  fontSize: 24,
                  padding: "6px 16px",
                  borderRadius: 999,
                  border: "2px solid #273444",
                  color: "#e4e9ef",
                }}
              >
                {t}
              </div>
            ))}
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "flex-end", gap: 8, height: 150, borderBottom: "4px solid #e4e9ef" }}>
          {BARS.map((v, i) => (
            <div
              key={i}
              style={{
                flex: 1,
                height: v === 0 ? 0 : Math.max(18, (v / 9) * 150),
                borderRadius: "6px 6px 0 0",
                background: v >= 7 ? HEAT.high : v >= 2 ? HEAT.mid : HEAT.low,
              }}
            />
          ))}
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Plex", data: bold, weight: 700, style: "normal" },
        { name: "Plex", data: regular, weight: 400, style: "normal" },
      ],
    },
  );
}
