# 📅 증시 캘린더 — 한국·미국 증시 일정 캘린더

네 마녀의 날, FOMC, CPI 발표처럼 한국·미국 증시에 변동성을 줄 수 있는 일정을 캘린더로 보여주고, 매일 새벽 Claude가 새 소식을 모아 자동으로 갱신하는 포트폴리오 프로젝트

배포 주소: [kgrstock.vercel.app](https://kgrstock.vercel.app)

---

## 💡 개발 동기

주식 투자를 하다 보면 "오늘 왜 이렇게 흔들리지?" 싶은 날이 있는데, 나중에 보면 선물·옵션 만기일이나 금리 발표 같은 일정이 겹친 경우가 많았습니다.
이런 일정을 한 곳에서 미리 보고, 지난 일정은 실제 결과까지 확인할 수 있는 캘린더를 직접 만들어보고 싶었습니다.
화면 구현에 그치지 않고, AI(Claude)가 매일 웹을 검색해 데이터를 갱신하는 자동화 파이프라인까지 설계하는 것을 목표로 개발했습니다.

---

## ⚡ 주요 기능

- **월별 캘린더** — 날짜마다 일정 제목(모바일은 중요도 점)을 표시, 일정이 3개 이상이면 가장 중요한 1개 + "N개 더 있음"으로 축약
- **변동성 지도** — 하루 일정의 중요도 합을 막대로 표시해 한 달 중 조심할 날을 한눈에 확인
- **다가오는 큰 일정** — 앞으로 2주 안의 "변동성 큼" 일정을 D-day 카드로 표시, 누르면 해당 날짜로 이동
- **날짜별 상세** — 시각(한국시간), 나라, 종류, 중요도, 설명을 카드로 표시
- **시장 예상** — 금리 결정은 결과별 확률 막대, 경제지표는 예상 / 이전 / 실제 값 비교
- **발표 결과** — 지난 일정은 실제 결과, 예상 대비(높음·수준·낮음), 시장 반응 표시
- **용어 풀이** — 카드에 나온 용어(점도표, 사이드카 등)를 칩으로 표시, 누르면 설명 펼침
- **주식 용어 사전** — `/terms` 페이지, 구조화 데이터(JSON-LD)로 검색 노출 고려
- **휴장일 표시** — 옅은 회색 바탕 + "한국 휴장 / 미국 휴장 / 한미 휴장" 라벨
- **필터** — 전체 / 한국 / 미국
- **년·월 선택** — 제목을 눌러 소식이 있는 달만 선택 (새로고침하면 항상 이번 달)
- **라이트 / 다크 테마** — 기본 라이트, 선택값 저장, 첫 화면 깜빡임 없이 적용
- **반응형** — 모바일·태블릿·PC 레이아웃 분리 (PC 상세 영역은 캘린더 높이에 맞춰 내부 스크롤)
- **접근성** — 캘린더는 화살표·Home/End 키로 날짜 이동, 월 선택 창 포커스 관리, 글자 대비 WCAG AA 기준 충족
- **SEO** — 메타데이터·대표 주소(canonical), sitemap.xml, robots.txt, 구조화 데이터(JSON-LD), 네이버·구글 소유 확인 코드 연동
- **공유 미리보기 이미지 · 아이콘** — `next/og`로 빌드 시 OG 이미지와 사이트 아이콘 생성
- **자동 업데이트** — 매일 밤 23:00(KST) GitHub Actions에서 Claude가 데이터를 조사·수정 후 커밋, Vercel 자동 재배포

---

## 🛠 기술 스택

| 분류 | 기술 |
|------|------|
| 프레임워크 | Next.js 16 (App Router, Cache Components), React 19 |
| 언어 | TypeScript |
| 스타일 | Tailwind CSS v4, CSS Custom Properties (라이트 / 다크) |
| 폰트 | IBM Plex Sans KR, Barlow Condensed (`next/font`) |
| 이미지 | `next/og` (ImageResponse) |
| 데이터 | 월별 JSON 파일 (`src/data/events/YYYY-MM.json`) |
| 자동화 | GitHub Actions + Claude Code CLI |
| 배포 | Vercel |

---

## 📁 프로젝트 구조

```
src/
├── app/
│   ├── layout.tsx              # 메타데이터, 폰트, 테마 초기화 스크립트
│   ├── page.tsx                # 첫 화면 (접속 시점의 한국시간 기준 이번 달)
│   ├── terms/page.tsx          # 주식 용어 사전 (JSON-LD 포함)
│   ├── opengraph-image.tsx     # 공유 미리보기 이미지
│   ├── icon.tsx, apple-icon.tsx # 사이트 아이콘 (icon-art.tsx 그림 공유)
│   ├── sitemap.ts, robots.ts   # 검색엔진용 sitemap.xml, robots.txt
│   ├── not-found.tsx           # 한국어 404 페이지
│   └── globals.css             # 디자인 토큰 (라이트 / 다크 색상)
├── components/
│   ├── CalendarApp.tsx         # 보고 있는 달 상태 관리 (URL 대신 화면 상태)
│   ├── SiteHeader.tsx          # 상단 바 (사이트 이름, 용어 사전, 테마 버튼)
│   ├── UpcomingStrip.tsx       # 다가오는 큰 일정 카드
│   ├── ThemeToggle.tsx         # 라이트 / 다크 전환 버튼
│   └── calendar/
│       ├── MonthCalendar.tsx   # 월 제목, 필터, 캘린더 + 상세 레이아웃
│       ├── MonthPicker.tsx     # 년·월 선택 창
│       ├── VolatilityStrip.tsx # 변동성 지도 (일별 막대)
│       ├── CalendarGrid.tsx    # 월 달력 그리드
│       ├── DayDetail.tsx       # 날짜별 상세 카드 목록
│       ├── ForecastBox.tsx     # 시장 예상 (확률 / 예상·이전·실제)
│       ├── ResultBox.tsx       # 발표 결과
│       ├── TermChips.tsx       # 용어 풀이 칩
│       └── heat.ts             # 중요도 색상, 변동성 점수 계산
├── data/
│   ├── events/
│   │   ├── YYYY-MM.json        # 월별 일정 데이터 (자동 업데이트 대상)
│   │   ├── index.ts            # 자동 생성되는 월별 데이터 목록
│   │   └── .backfill-done      # 첫 전체 조사 완료 표시
│   └── glossary.ts             # 용어 사전 데이터
├── lib/
│   ├── events.ts               # 서버에서 월별 데이터 읽기
│   ├── month.ts                # 날짜 계산, 라벨 등 공용 도우미
│   ├── site.ts                 # 사이트 주소·이름·설명 (SEO 공용)
│   └── theme.ts                # 테마 저장 키, 초기화 스크립트
└── types/
    └── event.ts                # 일정 데이터 타입 + 허용 값 목록

scripts/
├── generate-data-index.mjs     # 월별 JSON 파일을 찾아 index.ts 자동 생성
├── validate-events.mjs         # 데이터 형식 검사
└── update-events-prompt.md     # 자동 업데이트 때 Claude에게 주는 지시문

.github/workflows/
└── update-events.yml           # 매일 23:00(KST) 자동 업데이트 작업

PRODUCT.md                      # 누구를 위한 서비스인지, 지키는 원칙
DESIGN.md                       # 디자인 규칙 (색, 글꼴, 컴포넌트, 하지 말 것)
```

> 화면 코드는 데이터를 읽기만 하고, 데이터 변경은 JSON 파일에서만 일어나도록 분리했습니다. 자동 업데이트는 코드를 건드리지 않고 JSON 파일만 수정합니다.

---

## 🚀 시작하기

### 1. 의존성 설치

```bash
npm install
```

### 2. 개발 서버 실행

```bash
npm run dev
```

→ [http://localhost:3000](http://localhost:3000) 접속

> 화면을 보는 데는 별도 환경 변수가 필요 없습니다.

### 3. 데이터 검사

```bash
npm run data:check
```

`npm run dev` / `npm run build` 전에는 월별 데이터 목록 생성(`data:index`)과 형식 검사가 자동으로 실행됩니다.

### 4. 자동 업데이트 설정 (GitHub Actions)

저장소 **Settings → Secrets and variables → Actions**에 아래 중 하나를 등록합니다.

| 이름 | 설명 |
|------|------|
| `CLAUDE_CODE_OAUTH_TOKEN` | Claude 구독(Pro/Max) 토큰. 터미널에서 `claude setup-token`으로 발급 |
| `ANTHROPIC_API_KEY` | Anthropic API 키 (사용량만큼 과금) |

등록 후 **Actions → 증시 일정 업데이트 → Run workflow**를 한 번 실행하면 첫 전체 조사(backfill)가 진행되고, 이후에는 매일 23:00(KST)에 자동으로 실행됩니다 (23:45 예비 실행).

### 5. 검색엔진 등록 (선택)

네이버 서치어드바이저, 구글 서치 콘솔에서 받은 소유 확인 코드를 Vercel 환경 변수에 넣으면 메타 태그로 자동 추가됩니다.

| 이름 | 설명 |
|------|------|
| `NAVER_SITE_VERIFICATION` | 네이버 서치어드바이저 HTML 태그의 content 값 |
| `GOOGLE_SITE_VERIFICATION` | 구글 서치 콘솔 HTML 태그의 content 값 |
| `NEXT_PUBLIC_SITE_URL` | 사이트 주소를 바꿀 때만 (기본값 `https://kgrstock.vercel.app`) |

> Windows PowerShell에서 실행 정책 때문에 `npm`, `claude`가 막히면 `npm.cmd`, `claude.cmd`로 실행합니다.

---

## 🔧 개발하면서 해결한 문제들

### 1. 다크 모드로 바꿔도 색이 바뀌지 않는 문제

기본 테마를 라이트로 바꾸면서 라이트 색 블록(`:root`)을 다크 블록 아래로 옮겼더니, 다크 모드에서도 라이트 색이 그대로 보였습니다.

다크 모드일 때 `<html>`은 `:root`와 `[data-theme="dark"]`에 모두 해당하는데, 두 선택자의 우선순위가 같아 **파일에서 나중에 나온 쪽**이 적용되기 때문이었습니다. 라이트 블록을 위로, 다크 블록을 아래로 배치해 해결하고, 같은 실수를 막기 위해 CSS에 주석을 남겼습니다.

```css
:root, [data-theme="light"] { --paper: #eceff2; /* ... */ }
[data-theme="dark"] { --paper: #0f1721; /* ... */ } /* 반드시 아래에 */
```

---

### 2. 공유 미리보기 이미지 생성 단계에서 빌드가 멈추는 문제

OG 이미지에 한글을 넣기 위해 Google Fonts에서 글꼴을 받아오도록 했더니, 빌드가 60초 제한을 넘겨 실패했습니다.

Next.js 16의 Cache Components 환경에서는 **캐시되지 않은 네트워크 요청**이 있으면 빌드 시 미리 렌더링하지 못하고 요청 시점까지 기다리게 됩니다. 글꼴을 받아오는 부분을 `"use cache"` 함수로 분리해 빌드 결과에 포함되도록 했고, 이미지에 쓰이는 글자만 받아오도록 해 용량도 줄였습니다.

```ts
async function loadFonts() {
  "use cache";
  cacheLife("max");
  return { bold: await fetchFont(700, TITLE + SUBHEAD), regular: await fetchFont(400, SUBTITLE) };
}
```

---

### 3. GitHub Actions에서 Claude가 "Not logged in"으로 바로 종료되는 문제

토큰을 Secrets에 등록했는데도 첫 실행이 20초 만에 `Not logged in · Please run /login`으로 실패했습니다.

로그를 보니 최신 npm이 보안상 **패키지 설치 후 스크립트(postinstall)를 기본으로 막아**, Claude Code CLI 설치가 마무리되지 않은 상태였습니다. 설치 스크립트를 허용하는 옵션을 추가하고, npm 버전에 따라 옵션이 동작하지 않으면 설치 스크립트를 직접 실행하도록 했습니다. 실패 시 마지막 로그가 Actions 요약 화면에 바로 보이도록 개선했습니다.

```bash
npm install -g --allow-scripts=@anthropic-ai/claude-code @anthropic-ai/claude-code
claude --version || node "$(npm root -g)/@anthropic-ai/claude-code/install.cjs"
```

---

### 4. 상세 영역이 길어지면 캘린더 박스까지 늘어나는 문제

일정이 많은 날을 선택하면 오른쪽 상세 영역이 길어지면서, 같은 그리드 줄에 있는 캘린더 박스도 함께 늘어나 아래에 빈 공간이 생겼습니다.

PC에서는 상세 영역을 `absolute`로 띄워 **그리드 높이 계산에서 제외**하고, 캘린더 높이만큼만 차지하도록 했습니다. 날짜 제목은 고정하고 카드 목록만 내부 스크롤되며, 목록 끝에 닿으면 페이지 스크롤로 자연스럽게 이어지도록 했습니다.

```tsx
<div className="lg:relative">
  <div className="lg:absolute lg:inset-0">
    <DayDetail ... />
  </div>
</div>
```

---

### 5. "오늘" 표시가 서버와 브라우저에서 달라지는 문제

오늘 날짜를 서버에서 미리 계산하면 빌드 시점의 날짜로 고정되고, 브라우저에서 계산하면 하이드레이션 불일치가 생길 수 있었습니다.

처음에는 오늘 표시를 브라우저에서만 계산했더니, 새로고침할 때 1일이 잠깐 선택됐다가 오늘로 바뀌는 깜빡임이 생겼습니다.

그래서 서버가 `connection()` 이후 접속 시점의 **한국시간**으로 오늘을 한 번만 계산해 캘린더에 넘겨주도록 바꿨습니다. 서버와 브라우저가 같은 값을 쓰므로 하이드레이션 불일치도, 첫 화면 깜빡임도 없습니다.

---

## 📌 구현 참고 사항

### 데이터 구조
일정은 `src/data/events/YYYY-MM.json`에 달별로 저장합니다. 날짜와 시각은 모두 **한국시간** 기준이며, 미국 장 마감 이후 발표는 한국시간 다음 날로 기록합니다. 허용되는 나라·일정 종류는 `src/types/event.ts`의 배열 한 곳에서 관리하고, 검사 스크립트도 같은 배열을 읽습니다.

### 중요도와 변동성 지도
일정마다 중요도(1: 참고, 2: 주의, 3: 변동성 큼)를 두고, 변동성 지도 막대 높이는 하루 일정 중요도의 합(휴장 제외)으로 계산합니다. 막대 색은 그날 가장 높은 중요도를 따릅니다.

### 확정 여부
공식 발표로 확인되지 않은 일정은 `confirmed: false`로 저장하고, 화면에 "예상 일정이에요" 표시를 붙입니다. 자동 업데이트에서 공식 발표가 확인되면 확정으로 바뀝니다.

### 자동 업데이트
- **backfill (처음 한 번)** — 지정한 달 전체를 다시 조사하고, 끝나면 `.backfill-done` 파일을 남깁니다.
- **daily (매일)** — 전날 소식·결과와 이번 달·다음 달 일정만 조사합니다.
  - GitHub 예약 실행: 한국시간 23:00에 실행하고, 23:45는 23:00 실행이 성공했으면 건너뛰는 예비 실행입니다. 밤 9시 이후 실행은 다음 날 기준으로 계산해서, 그날 하루를 "전날"로 보고 결과를 모읍니다. GitHub 예약은 늦게 시작하거나 빠질 수 있어서 예비 실행을 두었고, `timezone: "Asia/Seoul"`로 한국시간 그대로 적었습니다.
  - Actions 실행 요약에 예약 실행인지 직접 실행인지와 실행·건너뜀 여부가 남습니다.
- Claude에게는 웹 검색과 데이터 파일 편집, 검사 스크립트 실행만 허용하고, 1회 실행 비용 상한(backfill $5, daily $2)을 둡니다.
- 데이터 검사나 빌드가 실패하면 커밋하지 않아 사이트에는 영향이 없습니다.

### 투자 관련 안내
이 서비스의 일정과 시장 예상·결과는 공개된 자료를 정리한 것으로, 발표 기관 사정에 따라 바뀔 수 있습니다. 투자 판단의 책임은 본인에게 있습니다.
