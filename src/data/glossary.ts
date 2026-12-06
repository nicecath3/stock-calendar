export interface GlossaryTerm {
  /** 주소에 쓰는 영문 id (/terms#id) */
  id: string;
  term: string;
  /** 일정 글에서 이 용어를 찾을 때 쓰는 단어들 */
  matches: string[];
  /** 카드에서 보여줄 한두 문장 설명 */
  short: string;
  /** 용어 사전 페이지에서 덧붙이는 설명 */
  more?: string;
}

/** 일정 카드에 자주 나오는 주식 용어 */
export const GLOSSARY: GlossaryTerm[] = [
  {
    id: "quadruple-witching",
    term: "네 마녀의 날",
    matches: ["네 마녀의 날", "쿼드러플 위칭", "동시만기"],
    short: "주가지수 선물·옵션과 개별주식 선물·옵션 네 가지 만기가 한날에 겹치는 날이에요.",
    more: "한국은 3·6·9·12월 둘째 목요일, 미국은 셋째 금요일이에요. 만기 전에 포지션을 정리하거나 다음 달로 넘기는 매매가 몰려서, 특히 장 마감 무렵 거래량과 가격 변동이 커져요.",
  },
  {
    id: "option-expiry",
    term: "옵션 만기일",
    matches: ["옵션 만기"],
    short: "옵션 계약의 권리 행사 기한이 끝나는 날이에요. 만기를 앞두고 관련 매매가 늘어나요.",
    more: "코스피200 옵션은 매달 둘째 목요일, 미국 월간 옵션은 매달 셋째 금요일에 만기돼요.",
  },
  {
    id: "closing-auction",
    term: "동시호가",
    matches: ["동시호가"],
    short: "일정 시간 동안 들어온 주문을 모아 한 가격으로 한꺼번에 체결하는 방식이에요.",
    more: "한국 증시는 장 마감 전 15:20~15:30에 동시호가로 종가를 정해요. 만기일에는 이 10분 동안 큰 주문이 몰리기도 해요.",
  },
  {
    id: "program-trading",
    term: "프로그램 매매",
    matches: ["프로그램 매매", "프로그램 매수"],
    short: "컴퓨터가 정해진 조건에 따라 여러 종목을 한꺼번에 사고파는 매매예요.",
    more: "선물과 현물 가격 차이를 노리는 차익거래가 대표적이에요. 만기일이나 지수 변경일에 규모가 커져 지수를 크게 움직이기도 해요.",
  },
  {
    id: "sidecar",
    term: "사이드카",
    matches: ["사이드카"],
    short: "선물 가격이 급등락할 때 프로그램 매매 주문을 5분 동안 멈추는 장치예요.",
    more: "코스피200 선물이 전날보다 5% 이상 오르거나 내린 상태가 1분 이상 이어지면 발동돼요. 오를 때는 '매수 사이드카', 내릴 때는 '매도 사이드카'라고 해요. 하루 한 번만 발동돼요.",
  },
  {
    id: "fomc",
    term: "FOMC",
    matches: ["FOMC"],
    short: "미국 기준금리를 정하는 연방준비제도(연준)의 회의예요. 1년에 8번 열려요.",
    more: "결과 발표는 미국 동부시간 오후 2시(한국시간 새벽 3~4시)이고, 30분 뒤 의장 기자회견이 이어져요. 전 세계 금리와 환율, 주가에 가장 큰 영향을 주는 일정 중 하나예요.",
  },
  {
    id: "dot-plot",
    term: "점도표",
    matches: ["점도표"],
    short: "FOMC 위원들이 생각하는 앞으로의 적정 금리를 점으로 찍어 모은 표예요.",
    more: "3·6·9·12월 회의 때 경제전망과 함께 나와요. 시장은 점들의 가운데 값을 보고 내년에 금리를 몇 번 내리거나 올릴지 가늠해요.",
  },
  {
    id: "fedwatch",
    term: "FedWatch",
    matches: ["FedWatch"],
    short: "금리 선물 가격으로 계산한, 시장이 예상하는 FOMC 결과별 확률이에요.",
    more: "시카고상품거래소(CME)가 제공해요. 발표 직전까지 계속 바뀌어서 시장 분위기를 보는 지표로 많이 써요.",
  },
  {
    id: "bok-mpc",
    term: "금융통화위원회",
    matches: ["금융통화위원회", "금통위"],
    short: "한국 기준금리를 정하는 한국은행의 최고 의사결정 기구예요. 금리는 1년에 8번 정해요.",
    more: "결정은 보통 오전 10시쯤 발표되고, 이어서 총재 기자회견이 열려요. 원·달러 환율과 은행·건설·부동산 관련주에 영향을 줘요.",
  },
  {
    id: "boj",
    term: "일본은행(BOJ)",
    matches: ["일본은행", "BOJ"],
    short: "일본의 중앙은행이에요. 금리 결정이 엔화 가치와 아시아 증시에 영향을 줘요.",
    more: "엔화로 돈을 빌려 다른 나라 자산에 투자하는 '엔 캐리 트레이드'가 많아서, 일본 금리가 오르면 전 세계 자금 흐름이 흔들리기도 해요.",
  },
  {
    id: "cpi",
    term: "CPI (소비자물가지수)",
    matches: ["CPI", "소비자물가"],
    short: "소비자가 사는 물건과 서비스 가격이 얼마나 올랐는지 보여주는 물가 지표예요.",
    more: "미국 CPI가 예상보다 높으면 금리 인하가 늦어질 수 있다는 걱정에 주가, 특히 성장주가 약해지는 경우가 많아요. 에너지·식품을 뺀 '근원 CPI'도 함께 봐요.",
  },
  {
    id: "ppi",
    term: "PPI (생산자물가지수)",
    matches: ["PPI", "생산자물가"],
    short: "기업이 물건을 만들고 파는 단계의 가격 변화를 보여주는 물가 지표예요.",
    more: "생산 단계 가격이 오르면 시간이 지나 소비자 가격(CPI)에도 반영되는 경우가 많아서, CPI를 미리 가늠하는 데 써요.",
  },
  {
    id: "nonfarm-payrolls",
    term: "비농업 고용 (고용보고서)",
    matches: ["고용보고서", "비농업 고용"],
    short: "미국에서 농업을 뺀 일자리가 한 달 동안 얼마나 늘었는지 보여주는 지표예요.",
    more: "보통 매달 첫째 금요일에 실업률과 함께 발표돼요. 고용이 너무 강하면 금리 인하 기대가 줄고, 너무 약하면 경기 걱정이 커져요.",
  },
  {
    id: "retail-sales",
    term: "소매판매",
    matches: ["소매판매"],
    short: "가게와 온라인에서 팔린 물건의 금액으로, 소비가 얼마나 활발한지 보여줘요.",
  },
  {
    id: "gdp-advance",
    term: "GDP 속보치",
    matches: ["GDP"],
    short: "한 분기의 경제 성장률을 처음으로 추정해 발표하는 값이에요.",
    more: "미국은 속보치, 잠정치, 확정치 순서로 세 번 발표하고, 시장은 처음 나오는 속보치에 가장 크게 반응해요.",
  },
  {
    id: "export-import",
    term: "수출입동향",
    matches: ["수출입동향"],
    short: "한 달 동안 한국의 수출·수입 금액을 정리한 발표예요. 매달 1일에 나와요.",
    more: "반도체·자동차 수출이 코스피 대형주 실적과 바로 이어져서, 국내 증시에서 특히 중요하게 봐요.",
  },
  {
    id: "industrial-activity",
    term: "산업활동동향",
    matches: ["산업활동동향", "트리플 감소"],
    short: "생산·소비·투자가 한 달 동안 어떻게 움직였는지 보여주는 국가데이터처 발표예요.",
    more: "세 가지가 모두 줄면 '트리플 감소', 모두 늘면 '트리플 증가'라고 불러요.",
  },
  {
    id: "consensus",
    term: "컨센서스",
    matches: ["컨센서스"],
    short: "여러 전문가 예상치를 모은 평균값이에요. 실제 결과와 비교해 '예상보다 높다·낮다'를 판단해요.",
  },
  {
    id: "preliminary-earnings",
    term: "잠정실적",
    matches: ["잠정실적"],
    short: "회계 마감 전에 매출·영업이익을 대략 먼저 공개하는 실적이에요.",
    more: "삼성전자는 분기가 끝나고 1주일쯤 뒤에 잠정실적을 내고, 한 달쯤 뒤에 사업부별 내용이 담긴 확정실적을 내요.",
  },
  {
    id: "index-rebalancing",
    term: "지수 정기변경 (리밸런싱)",
    matches: ["정기변경", "리밸런싱", "지수 변경"],
    short: "주가지수에 들어가는 종목을 정해진 날에 새로 바꾸는 것이에요.",
    more: "새로 들어가는 종목은 지수를 따라 사는 자금(패시브 자금)이 사들이고, 빠지는 종목은 팔아요. 그래서 적용일 장 마감에 거래량이 크게 늘어요.",
  },
  {
    id: "msci",
    term: "MSCI 지수",
    matches: ["MSCI"],
    short: "전 세계 기관투자자가 많이 따라 하는 글로벌 주가지수예요.",
    more: "MSCI 지수에 편입되거나 비중이 바뀌면 외국인 자금이 크게 들어오거나 빠져나가요. 분기마다 구성을 바꿔요.",
  },
  {
    id: "passive-fund",
    term: "패시브 자금",
    matches: ["패시브"],
    short: "특정 지수를 그대로 따라 투자하는 펀드·ETF의 돈이에요. 지수 구성이 바뀌면 기계적으로 사고팔아요.",
  },
  {
    id: "stabilization-fund",
    term: "증안펀드 (증권시장안정펀드)",
    matches: ["증안펀드", "증권시장안정펀드"],
    short: "주가가 크게 떨어질 때 금융권이 돈을 모아 주식을 사서 시장을 받치는 펀드예요.",
    more: "실제 투입 규모보다 '정부와 금융권이 시장을 받친다'는 신호 효과가 커서, 발표만으로도 지수가 반등하기도 해요.",
  },
  {
    id: "major-shareholder-tax",
    term: "대주주 양도세",
    matches: ["대주주"],
    short: "한 종목을 일정 금액 이상 가진 '대주주'가 주식을 팔아 번 돈에 매기는 세금이에요.",
    more: "연말 기준으로 대주주인지 정해서, 해마다 12월 말에 대주주 판정을 피하려는 개인 매도가 몰리곤 해요.",
  },
  {
    id: "early-close",
    term: "조기폐장",
    matches: ["조기폐장"],
    short: "평소보다 일찍 장을 마치는 날이에요. 미국은 추수감사절 다음 날 등 연휴 앞뒤에 있어요.",
  },
];

/** 일정 글(제목·설명·예상 항목)에 나오는 용어를 찾아요 */
export function findTerms(text: string): GlossaryTerm[] {
  return GLOSSARY.filter((t) => t.matches.some((m) => text.includes(m)));
}

/** 용어 사전 페이지의 묶음 (용어 id 순서대로 보여줘요) */
export const GLOSSARY_GROUPS: { title: string; ids: string[] }[] = [
  { title: "만기·수급", ids: ["quadruple-witching", "option-expiry", "closing-auction", "program-trading", "passive-fund"] },
  { title: "금리·중앙은행", ids: ["fomc", "dot-plot", "fedwatch", "bok-mpc", "boj"] },
  {
    title: "경제지표",
    ids: ["cpi", "ppi", "nonfarm-payrolls", "retail-sales", "gdp-advance", "export-import", "industrial-activity"],
  },
  { title: "실적·지수", ids: ["consensus", "preliminary-earnings", "index-rebalancing", "msci"] },
  { title: "제도·세금", ids: ["sidecar", "stabilization-fund", "major-shareholder-tax", "early-close"] },
];
