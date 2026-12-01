// 사이트 아이콘 그림: 남색 바탕 위에 변동성 지도와 같은 막대 3개 (참고·주의·변동성 큼)
export function IconArt({ size }: { size: number }) {
  const unit = size / 32;
  const bars = [
    { h: 9, color: "#a7b1bc" },
    { h: 15, color: "#f2b544" },
    { h: 21, color: "#f2683a" },
  ];
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "flex-end",
        justifyContent: "center",
        gap: 3 * unit,
        background: "#14202e",
        borderRadius: 7 * unit,
        paddingBottom: 6 * unit,
      }}
    >
      {bars.map((b) => (
        <div
          key={b.color}
          style={{
            width: 6 * unit,
            height: b.h * unit,
            background: b.color,
            borderRadius: `${1.5 * unit}px ${1.5 * unit}px 0 0`,
          }}
        />
      ))}
    </div>
  );
}
