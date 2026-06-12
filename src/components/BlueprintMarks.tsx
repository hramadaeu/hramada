export default function BlueprintMarks() {
  const marks: { x: number; y: number }[] = [];
  for (let x = 60; x < 1920; x += 120) {
    for (let y = 60; y < 1080; y += 120) {
      if (x % 240 === 0 && y % 240 === 0) {
        marks.push({ x, y });
      }
    }
  }

  return (
    <div className="fixed inset-0 z-[1] pointer-events-none">
      <svg
        width="100%"
        height="100%"
        className="absolute inset-0"
        preserveAspectRatio="none"
      >
        {marks.map((m, i) => (
          <g key={i} opacity={0.06}>
            <circle cx={m.x} cy={m.y} r="6" fill="none" stroke="#D4CFC8" strokeWidth="0.5" />
            <line x1={m.x - 10} y1={m.y} x2={m.x + 10} y2={m.y} stroke="#D4CFC8" strokeWidth="0.3" />
            <line x1={m.x} y1={m.y - 10} x2={m.x} y2={m.y + 10} stroke="#D4CFC8" strokeWidth="0.3" />
          </g>
        ))}
      </svg>
    </div>
  );
}
