import { seeded } from "../lib/utils";
import { COLORS } from "../constants/colors";

export default function CellArt({ index }: { index: number }) {
  const s = (offset: number) => seeded(index * 9973 + offset);
  const count = 2 + Math.floor(s(1) * 3);
  const rects = [];
  for (let i = 0; i < count; i++) {
    const w = 18 + s(i * 5 + 2) * 52;
    const h = 18 + s(i * 7 + 3) * 52;
    const x = s(i * 11 + 4) * (82 - w);
    const y = s(i * 13 + 5) * (82 - h);
    const color = COLORS[Math.floor(s(i * 17 + 6) * COLORS.length)];
    const opacity = 0.35 + s(i * 19 + 7) * 0.55;
    rects.push(
      <rect key={i} x={x} y={y} width={w} height={h} fill={color} opacity={opacity} rx={1.5} />
    );
  }
  return (
    <svg viewBox="0 0 82 82" className="w-full h-full" aria-hidden="true">
      {rects}
    </svg>
  );
}
