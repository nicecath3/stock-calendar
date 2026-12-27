---
name: 증시 캘린더
description: 한국·미국 증시 일정을 변동성 중심으로 보여주는 캘린더
colors:
  paper: "#eceff2"
  surface: "#ffffff"
  ink: "#14202e"
  ink-soft: "#5b6877"
  line: "#d3d9e0"
  heat-low: "#a7b1bc"
  heat-mid: "#f0a830"
  heat-high: "#e2531b"
  dark-paper: "#0f1721"
  dark-surface: "#172230"
  dark-ink: "#e4e9ef"
  dark-ink-soft: "#8e9bab"
  dark-line: "#273444"
  dark-heat-low: "#5f6c7b"
  dark-heat-mid: "#f2b544"
  dark-heat-high: "#f2683a"
typography:
  display:
    fontFamily: "Barlow Condensed, IBM Plex Sans KR, sans-serif"
    fontSize: "6rem"
    fontWeight: 600
    lineHeight: 0.8
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "IBM Plex Sans KR, Apple SD Gothic Neo, Malgun Gothic, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.3
  title:
    fontFamily: "IBM Plex Sans KR, Apple SD Gothic Neo, Malgun Gothic, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 700
    lineHeight: 1.375
  body:
    fontFamily: "IBM Plex Sans KR, Apple SD Gothic Neo, Malgun Gothic, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.625
    fontFeature: "tnum"
  label:
    fontFamily: "IBM Plex Sans KR, Apple SD Gothic Neo, Malgun Gothic, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: 1.4
  numeral:
    fontFamily: "Barlow Condensed, IBM Plex Sans KR, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 600
    lineHeight: 1
rounded:
  sm: "4px"
  md: "6px"
  lg: "8px"
  xl: "12px"
  full: "9999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "24px"
  xl: "32px"
components:
  month-nav-button:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.lg}"
    size: "40px"
  icon-button-ghost:
    textColor: "{colors.ink-soft}"
    rounded: "{rounded.lg}"
    size: "40px"
  event-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "14px 16px"
  term-chip:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.full}"
    padding: "4px 10px"
  term-chip-active:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.surface}"
    rounded: "{rounded.full}"
    padding: "4px 10px"
  country-tag:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "2px 6px"
---

# Design System: 증시 캘린더

## Overview

**Creative North Star: "트레이딩 데스크의 일정 수첩"**

투자자가 책상 위에 펼쳐 두고 장 시작 전에 훑어보는 업무용 수첩이에요. 수첩은 꾸미는 물건이 아니라 쓰는 물건이라서, 화면은 차분한 회색 바탕 위에 흰 종이 칸(캘린더, 카드)을 놓고 글자와 숫자로 말해요. 색은 거의 쓰지 않다가 "조심할 날"에만 노랑과 주황이 켜져요. 그래서 색이 보이는 곳이 곧 중요한 곳이에요.

정보 밀도는 경험 있는 투자자 기준이에요. 날짜 숫자는 좁고 단단한 숫자 서체로 크게, 설명은 작고 촘촘하게 둬요. 그림자나 장식 대신 테두리와 바탕색 차이로만 구역을 나누고, 모든 숫자는 자리가 맞는 숫자(tabular)로 써서 표처럼 읽혀요.

라이트 모드가 기본이고, 같은 구조를 그대로 뒤집은 다크 모드가 있어요. 두 모드는 색 값만 다르고 규칙은 같아요.

**Key Characteristics:**
- 무채색 수첩 바탕 + 변동성에만 쓰는 신호색 3단계
- 날짜·시각은 좁은 숫자 서체(Barlow Condensed), 글은 IBM Plex Sans KR
- 그림자 없이 테두리와 바탕 차이로 구분하는 평평한 화면
- 모든 숫자는 자리 맞춤 숫자, 모든 시각은 한국시간

## Colors

차분한 청회색 무채색 위에, 변동성 단계만 따뜻한 신호색으로 표시하는 팔레트예요.

### Primary
- **먹색 (Desk Ink)** (`ink`): 제목, 본문, 고른 날짜 표시·오늘 날짜·오늘/내일 D-day 배지 배경처럼 "지금 이것"을 가리키는 곳. 강조는 색이 아니라 먹색의 진함으로 해요.

### Secondary
- **경보 주황 (Alert Ember)** (`heat-high`): 중요도 3 "변동성 큼". 변동성 지도 막대, 캘린더·카드의 중요도 점.
- **주의 노랑 (Caution Amber)** (`heat-mid`): 중요도 2 "주의".
- **참고 회색 (Reference Slate)** (`heat-low`): 중요도 1 "참고"와 휴장 관련 표시.

### Neutral
- **수첩 바탕 (Desk Paper)** (`paper`): 페이지 바탕, 칩·태그 바탕, 비어 있는 칸.
- **흰 종이 (Sheet White)** (`surface`): 캘린더, 카드, 버튼처럼 "올려놓은 종이".
- **연필 회색 (Pencil Gray)** (`ink-soft`): 보조 설명, 요일, 범례, 시각 아래 설명.
- **괘선 (Ruled Line)** (`line`): 캘린더 칸 구분선, 카드 테두리, 상단 바 아래 선.
- 다크 모드는 `dark-` 접두사가 붙은 같은 역할의 색을 써요. 신호색은 어두운 바탕에서 잘 보이도록 한 단계 밝아요.

### Named Rules
**The Signal-Only Color Rule.** 노랑·주황은 중요도(변동성) 표시에만 써요. 버튼, 링크, 장식에 신호색을 쓰면 "조심할 날"이 묻혀요.

**The Not-Red-Blue Rule.** 빨강·파랑은 한국 투자자에게 상승·하락으로 읽혀서 쓰지 않아요. 변동성은 노랑→주황으로만 표현해요. 단 하나의 예외는 테마 히트맵(`/themes`)이에요. 여기는 진짜 상승·하락을 보여주는 곳이라 빨강(`up-1~3`)=오름, 파랑(`down-1~3`)=내림을 쓰고, 색과 함께 +/- 숫자를 항상 적어요. 이 색은 다른 화면에 쓰지 않아요.

## Typography

**Display Font:** Barlow Condensed (with IBM Plex Sans KR)
**Body Font:** IBM Plex Sans KR (with Apple SD Gothic Neo, Malgun Gothic)

**Character:** 좁고 단단한 숫자 서체가 달력과 시각을 표처럼 정렬하고, 단정한 한글 고딕이 설명을 맡아요. 숫자와 글이 서로 역할을 나눠요.

### Hierarchy
- **Display** (600, 4.5rem 모바일 / 6rem PC, 0.8): 월 숫자("12") 한 곳에만.
- **Headline** (700, 1.25rem 모바일 / 1.5rem PC): "12월 증시 일정" 페이지 제목.
- **Title** (700, 0.9375rem): 일정 카드 제목, 섹션 제목("다가오는 큰 일정").
- **Body** (400, 0.875rem, 1.625): 일정 설명, 결과·예상 설명.
- **Label** (500, 0.75rem): 나라·종류 태그, 범례, 버튼 글자. 가장 작은 보조 글자는 11px까지.
- **Numeral** (Barlow Condensed 600, 1rem~1.875rem): 캘린더 날짜, 시각, 상세 날짜("12.4"), D-day.

### Named Rules
**The Numbers-Are-Condensed Rule.** 날짜·시각·확률 같은 숫자 정보는 Barlow Condensed로, 문장은 IBM Plex Sans KR로 써요. 섞지 않아요.

**The Tabular Rule.** 모든 숫자는 자리 맞춤 숫자(`tnum`)로 써서 줄이 바뀌어도 자릿수가 흔들리지 않게 해요.

## Layout

- 최대 너비 1280px(`max-w-7xl`) 가운데 정렬, 좌우 여백 16px(모바일) / 24px / 32px(PC).
- 위에서 아래 순서: 상단 바(사이트 이름·용어 사전·테마) → 월 제목·이전/다음 달 버튼 → 다가오는 큰 일정 → 변동성 지도 → 캘린더 + 날짜 상세.
- PC(1024px 이상): 캘린더와 상세가 2열(상세 304px / 1280px 이상에서 352px). 상세는 캘린더 높이만큼만 차지하고 안에서 스크롤돼요.
- 모바일: 1열. 캘린더 칸에는 제목 대신 중요도 점, 날짜를 누르면 아래 상세로 스크롤. 다가오는 일정 카드는 옆으로 넘겨요. 변동성 지도는 모바일 96px, 태블릿 160px, PC(lg 이상)는 달력이 첫 화면에 들어오도록 112px. 지난 날 막대는 색을 채우지 않고 같은 색 테두리만 그려요(반투명 금지: 신호색이 분홍·갈색으로 변해요).
- 섹션 사이 간격은 24px(모바일) / 32px(PC), 카드 안 요소 간격은 4~12px로 촘촘하게.

## Elevation & Depth

그림자를 쓰지 않는 평평한 화면이에요. 깊이는 "수첩 바탕(paper) 위의 흰 종이(surface)"라는 두 단계 바탕색과 1px 괘선(line)으로만 표현해요. 유일한 예외는 월 선택 창으로, 화면 위에 떠 있어야 해서 넓고 흐린 그림자를 써요.

### Named Rules
**The Flat Desk Rule.** 종이는 책상 위에 놓여 있지, 떠 있지 않아요. 카드와 버튼에 그림자를 넣지 않고, 위에 겹쳐 뜨는 창(월 선택)에만 그림자를 허용해요.

## Shapes

- 작은 모서리 둥글기를 단계별로 써요: 태그 4px, 작은 표시 6px, 카드·버튼·캘린더 8px, 떠 있는 창 12px, 칩·오늘 날짜 표시는 완전한 원형.
- 휴장일은 칸 전체를 옅은 회색(`closed`, 먹색 8%)으로 칠해 "거래 없음"을 표시해요. 장식용 줄무늬는 쓰지 않아요.
- 변동성 지도 막대는 위쪽 모서리만 살짝 둥글어요.

## Components

### Buttons
- **달 이동(이전·다음):** 흰 종이에 1px 괘선, 40px 높이. 이동할 달이 없으면 비활성(연필 회색 40%). 시장 필터(전체/한국/미국)는 2026-12에 없앴어요.
- **아이콘 버튼(테마 전환, 용어 사전):** 테두리 없는 40px 버튼. 마우스를 올리면 흰 종이 바탕이 깔려요.
- **Hover / Focus:** 색 전환만 쓰고 움직임은 없어요. 키보드 포커스는 먹색 2px 윤곽선(바깥 2px 간격).

### Chips
- **용어 칩:** 수첩 바탕 + 원형 테두리. 펼친 칩은 먹색 바탕에 흰 글자.
- **나라 태그(한국/미국/해외):** 수첩 바탕의 작은 4px 둥근 태그.

### Cards / Containers
- **Corner Style:** 8px
- **Background:** 흰 종이(surface)
- **Shadow Strategy:** 없음 (The Flat Desk Rule)
- **Border:** 사방 1px 괘선. 중요도는 테두리가 아니라 카드 안의 색 점과 글자("변동성 큼")로 보여줘요. 한쪽에만 두꺼운 색 막대를 붙이지 않아요.
- **Internal Padding:** 일정 카드 14px 16px, 다가오는 일정 카드 12px 14px.

### Navigation
- **상단 바:** 사이트 아이콘(막대 3개) + "증시 캘린더"(16px, 700) 왼쪽, 용어 사전·테마 버튼 오른쪽. 아래쪽 1px 괘선.
- **월 선택:** 큰 월 숫자와 제목 전체가 버튼. 누르면 연도 화살표와 1~12월 4열 그리드가 떠요. 소식 없는 달은 흐리게 비활성.

### 변동성 지도 (Signature Component)
한 달의 날짜를 막대 하나씩으로 그리고, 막대 높이는 그날 일정 중요도의 합, 색은 그날 가장 높은 중요도예요. 오늘 막대 위에는 먹색 "오늘" 라벨, 휴장일은 옅은 회색 기둥. 막대를 누르면 그 날짜가 선택돼요. 이 서비스를 다른 캘린더와 구분하는 대표 요소예요.

### 캘린더 칸
날짜 숫자(Barlow Condensed) + 일정 제목 최대 2개(3개 이상이면 가장 중요한 1개와 "일정 N개 더 있음"). 오늘은 먹색 원 안의 흰 숫자, 선택한 날은 먹색 2px 테두리.

## Do's and Don'ts

### Do:
- **Do** 중요도는 항상 `heat-low` / `heat-mid` / `heat-high` 세 단계로만 표시해요.
- **Do** 날짜·시각·숫자는 Barlow Condensed + 자리 맞춤 숫자로 써요.
- **Do** 새 화면 요소도 흰 종이(surface) + 1px 괘선(line) + 8px 둥글기로 만들어요.
- **Do** 라이트·다크 두 모드에서 같은 역할의 색 토큰을 써요. 색 값을 직접 쓰지 않아요.

### Don't:
- **Don't** 테마 히트맵 말고는 빨강·파랑을 쓰지 마세요. 상승·하락으로 오해돼요.
- **Don't** 노랑·주황을 버튼이나 장식에 쓰지 마세요. 신호색은 중요도 전용이에요.
- **Don't** 카드에 그림자를 넣지 마세요. 그림자는 떠 있는 창에만 써요.
- **Don't** 확인되지 않은 숫자나 결과를 화면용 예시로 채워 넣지 마세요.
- **Don't** 카드 한쪽에만 두꺼운 색 막대(border-left 4px)를 붙이지 마세요. 중요도는 색 점 + 글자로 보여줘요.
- **Don't** 11px보다 작은 글자를 쓰지 마세요. 작은 글자는 연필 회색(`ink-soft`)보다 흐리게 만들지 않아요.
