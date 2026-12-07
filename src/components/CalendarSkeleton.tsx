/**
 * 캘린더 뼈대: 서버가 오늘 날짜로 캘린더를 그리는 동안 같은 자리·크기로 먼저 보여줘요.
 * 내용이 오면 그 자리에 그대로 채워져서, 다른 페이지에서 돌아올 때 빈 화면이 깜빡이지 않아요.
 * 아주 잠깐 보이는 화면이라 움직임은 넣지 않아요.
 */
const BAR = "rounded bg-line/70";
const UPCOMING_CARDS = 4;
const STRIP_BARS = [0, 22, 0, 46, 0, 0, 0, 0, 0, 100, 30, 0, 0, 0, 30, 30, 0, 100, 0, 0, 0, 0, 46, 0, 18, 0, 0, 0, 0, 30, 18];
const GRID_CELLS = 35;

export function CalendarSkeleton() {
  return (
    <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 sm:py-10 lg:px-8" aria-busy="true">
      <p className="sr-only" role="status">
        캘린더를 불러오고 있어요.
      </p>

      <div aria-hidden>
        {/* 월 제목 · 달 이동 버튼 */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex items-end gap-3">
            <div className={`${BAR} h-[58px] w-[4.5rem] sm:h-[77px] sm:w-24`} />
            <div className="pb-0.5">
              <div className={`${BAR} h-3.5 w-12`} />
              <div className={`${BAR} mt-2 h-6 w-36 sm:h-7 sm:w-44`} />
            </div>
          </div>
          <div className="flex gap-1.5">
            <div className="h-10 w-10 rounded-lg border border-line bg-surface" />
            <div className="h-10 w-10 rounded-lg border border-line bg-surface" />
          </div>
        </div>

        {/* 다가오는 큰 일정 */}
        <div className="mt-6 sm:mt-8">
          {/* 줄 높이를 실제 글자와 맞춰서, 내용이 와도 아래가 밀리지 않게 */}
          <div className="flex h-6 items-center justify-between sm:h-7">
            <div className={`${BAR} h-4 w-28 sm:h-5 sm:w-32`} />
            <div className={`${BAR} h-3 w-14`} />
          </div>
          <div className="-mx-4 mt-3 flex gap-3 overflow-hidden px-4 pb-2 sm:mx-0 sm:px-0">
            {Array.from({ length: UPCOMING_CARDS }, (_, i) => (
              <div key={i} className="h-[117px] w-[13.5rem] shrink-0 rounded-lg border border-line bg-surface px-3.5 py-3 sm:w-56">
                <div className="flex justify-between">
                  <div className={`${BAR} h-4 w-9`} />
                  <div className={`${BAR} h-4 w-24`} />
                </div>
                <div className={`${BAR} mt-3 h-4 w-40`} />
                <div className={`${BAR} mt-1.5 h-4 w-28`} />
              </div>
            ))}
          </div>
        </div>

        {/* 변동성 지도 */}
        <div className="mt-6 sm:mt-8">
          {/* 제목·설명과 색 설명: 휴대폰에서는 실제처럼 두 줄로 나뉘어요 */}
          <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
            <div>
              <div className="flex h-6 items-center">
                <div className={`${BAR} h-4 w-20`} />
              </div>
              <div className="mt-0.5 flex h-4 items-center">
                <div className={`${BAR} h-3 w-52`} />
              </div>
            </div>
            <div className="flex h-4 items-center">
              <div className={`${BAR} h-3 w-56`} />
            </div>
          </div>
          <div className="mt-3 flex h-24 items-end gap-[2px] border-b-2 border-line pt-6 sm:h-40 sm:gap-1 lg:h-28">
            {STRIP_BARS.map((h, i) => (
              <div key={i} className="min-w-0 flex-1 rounded-t-sm bg-line/70" style={{ height: `${h}%` }} />
            ))}
          </div>
          <div className="mt-2.5 h-3.5 sm:h-4" />
        </div>

        {/* 달력 · 날짜 상세 */}
        <div className="mt-6 grid gap-6 sm:mt-8 lg:grid-cols-[minmax(0,1fr)_19rem] lg:gap-8 xl:grid-cols-[minmax(0,1fr)_22rem]">
          <div className="overflow-hidden rounded-lg border border-line bg-surface">
            <div className="h-8 border-b border-line" />
            <div className="grid grid-cols-7">
              {Array.from({ length: GRID_CELLS }, (_, i) => (
                <div
                  key={i}
                  className={`min-h-14 p-1 sm:min-h-28 sm:p-2 ${i % 7 === 6 ? "" : "border-r"} ${i >= GRID_CELLS - 7 ? "" : "border-b"} border-line`}
                >
                  <div className={`${BAR} h-5 w-5 sm:h-6 sm:w-6`} />
                </div>
              ))}
            </div>
          </div>
          <div>
            <div className={`${BAR} h-8 w-28`} />
            <div className="mt-4 h-40 rounded-lg border border-line bg-surface" />
          </div>
        </div>
      </div>
    </main>
  );
}
