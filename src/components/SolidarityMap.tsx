import { motion } from "framer-motion";
import { ACCENT } from "../constants/colors";
import { useI18n } from "../i18n";

export default function SolidarityMap({ embedded }: { embedded?: boolean }) {
  const { t } = useI18n();

  const ROUTES = [
    { color: ACCENT.mustard,    width: 24, d: "M 100,410 L 280,410 L 280,420 L 480,220 L 530,220 L 670,80 L 700,80" },
    { color: ACCENT.terracotta, width: 21, d: "M 200,520 L 280,440 L 280,420 L 480,220 L 530,220 L 450,140 L 380,140" },
    { color: ACCENT.sage,       width: 23, d: "M 100,410 L 290,220 L 530,220" },
    { color: ACCENT.slate,      width: 21, d: "M 380,140 L 440,80 L 700,80" },
  ];

  const SPECIAL = { color: "#F9A8D4", width: 20, d: "M 100,410 L 200,410 L 200,520 L 280,440 L 280,420 L 380,320 L 380,140" };

  const CITIES = [
    { index: 0, x: 100, y: 410, labelX: 85,  labelAnchor: "end"   },
    { index: 1, x: 280, y: 420, labelX: 295, labelAnchor: "start" },
    { index: 2, x: 530, y: 220, labelX: 545, labelAnchor: "start" },
    { index: 3, x: 700, y: 80,  labelX: 715, labelAnchor: "start" },
    { index: 4, x: 380, y: 140, labelX: 365, labelAnchor: "end"   },
    { index: 5, x: 200, y: 520, labelX: 215, labelAnchor: "start" },
  ];

  const svg = (
    <svg
      viewBox="0 0 800 600"
      className="w-full max-h-[60vh]"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
    >
      {/* Animated routes */}
      {ROUTES.map((r, i) => (
        <motion.path
          key={i}
          d={r.d}
          stroke={r.color}
          strokeWidth={r.width}
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 0.85 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 1.8, ease: "easeInOut", delay: 0.4 + i * 0.25 }}
        />
      ))}

      {/* Special route */}
      <motion.path
        d={SPECIAL.d}
        stroke={SPECIAL.color}
        strokeWidth={SPECIAL.width}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity={0.85}
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 0.85 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 2.2, ease: "easeInOut", delay: 0.4 + 4 * 0.25 }}
      />

      {/* City nodes */}
      {CITIES.map((c) => (
        <g key={c.index}>
          <motion.circle
            cx={c.x}
            cy={c.y}
            r={5}
            fill="none"
            stroke="#1C1B1E"
            strokeWidth={0.5}
            opacity={0.25}
            initial={{ scale: 1, opacity: 0.25 }}
            whileInView={{ scale: [1, 1.4, 1], opacity: [0.25, 0.08, 0.25] }}
            viewport={{ once: true }}
            transition={{ duration: 3, ease: "easeInOut", repeat: Infinity, delay: 0.8 }}
          />
          <motion.circle
            cx={c.x}
            cy={c.y}
            r={9}
            fill="#EFECE4"
            initial={{ scale: 0, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: "easeOut", delay: 0.3 }}
          />
          <circle cx={c.x} cy={c.y} r={2.5} fill="#1C1B1E" opacity={0.6} />
          <text
            x={c.labelX}
            y={c.y + 3.5}
            textAnchor={c.labelAnchor === "end" ? "end" : "start"}
            fill="#6B6A6F"
            fontFamily="JetBrains Mono, monospace"
            fontSize="11"
            letterSpacing="0.15em"
          >
            {t.solidarity.cities[c.index].toUpperCase()}
          </text>
        </g>
      ))}

      <text
        x={550}
        y={480}
        textAnchor="middle"
        fontFamily="Inter, sans-serif"
        fontSize="13"
        fill="#6B6A6F"
        letterSpacing="0.08em"
        className="select-none"
      >
        {t.solidarity.poetry}
      </text>
    </svg>
  );

  if (embedded) {
    return <div className="flex justify-center">{svg}</div>;
  }

  return (
    <section className="relative w-full bg-surface overflow-hidden blueprint-grid">
      <div className="relative w-full h-[1.5px]">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-text/15 to-transparent" />
      </div>
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-24">
        <div className="flex justify-center">{svg}</div>
        <p className="mt-4 font-mono text-[11px] tracking-[0.15em] text-coral/80 text-center uppercase">
          _solidarity_map // 6 cities
        </p>
      </div>
    </section>
  );
}