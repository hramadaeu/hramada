import { useState, useCallback, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useI18n } from "../i18n";
import { COLORS, ACCENT } from "../constants/colors";
import SolidarityMap from "./SolidarityMap";

function seeded(seed: number): number {
  const x = Math.sin(seed + 1) * 10000;
  return x - Math.floor(x);
}

const ORG_META = [
  { code: "MH", status: "active" as const },
  { code: "FT", status: "active" as const },
  { code: "BQ", status: "active" as const },
  { code: "PM", status: "inactive" as const },
  { code: "YH", status: "inactive" as const },
];

function CellArt({ index }: {
  index: number;
}) {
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

function Tooltip({ code, name, desc, status, x, y }: {
  code: string;
  name: string;
  desc: string;
  status: string;
  x: number;
  y: number;
}) {
  const { t } = useI18n();
  const rightEdge = x + 16 + 260;
  const left = rightEdge > window.innerWidth - 12 ? x - 260 - 8 : x + 16;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95, y: -4 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95, y: -4 }}
      transition={{ duration: 0.15, ease: "easeOut" }}
      className="fixed z-50 pointer-events-none"
      style={{ left, top: y - 12 }}
    >
      <div className="bg-[#1A1B1E] text-[#F2EFE9] font-mono text-[10px] leading-relaxed rounded-[4px] border border-[#2A2B2E] px-3 py-2.5 shadow-xl max-w-[260px]">
        <div className="flex items-center gap-2 text-coral/70 text-[9px] tracking-[0.12em] uppercase mb-1.5">
          <span>ORG // {code}</span>
        </div>
        <div className="text-[#F2EFE9]/95 font-sans text-[11px] font-semibold mb-1">
          {name}
        </div>
        <div className="text-[#F2EFE9]/75 text-[9.5px] leading-[1.5]">
          {desc}
        </div>
        <div className="mt-2 text-slate/45 text-[8px] tracking-[0.08em]">
          _status: {status === "active" ? t.network.statusActive : t.network.statusInactive}
        </div>
      </div>
    </motion.div>
  );
}

const PARTNER_DIAGRAMS = [
  <svg key="d1" viewBox="0 0 80 80" className="w-full h-full" aria-hidden="true">
    <path d="M 10,40 L 70,40" stroke={ACCENT.terracotta} strokeWidth={5} strokeLinecap="round" opacity={0.8} />
    <path d="M 40,10 L 40,70" stroke={ACCENT.slate} strokeWidth={4.5} strokeLinecap="round" opacity={0.8} />
    <path d="M 20,18 L 62,62" stroke={ACCENT.mustard} strokeWidth={3.5} strokeLinecap="round" opacity={0.7} />
    <path d="M 60,18 L 18,62" stroke={ACCENT.text} strokeWidth={2.5} strokeLinecap="round" opacity={0.6} />
  </svg>,
  <svg key="d2" viewBox="0 0 80 80" className="w-full h-full" aria-hidden="true">
    <path d="M 15,15 L 65,65" stroke={ACCENT.slate} strokeWidth={5} strokeLinecap="round" opacity={0.8} />
    <path d="M 65,15 L 15,65" stroke={ACCENT.terracotta} strokeWidth={4.5} strokeLinecap="round" opacity={0.8} />
    <line x1="40" y1="10" x2="40" y2="70" stroke={ACCENT.mustard} strokeWidth={3} strokeLinecap="round" opacity={0.6} />
  </svg>,
  <svg key="d3" viewBox="0 0 80 80" className="w-full h-full" aria-hidden="true">
    <path d="M 15,25 L 65,25" stroke={ACCENT.text} strokeWidth={5} strokeLinecap="round" opacity={0.7} />
    <path d="M 15,40 L 65,40" stroke={ACCENT.slate} strokeWidth={4.5} strokeLinecap="round" opacity={0.7} />
    <path d="M 15,55 L 65,55" stroke={ACCENT.terracotta} strokeWidth={4} strokeLinecap="round" opacity={0.7} />
    <line x1="25" y1="25" x2="25" y2="55" stroke={ACCENT.mustard} strokeWidth={2.5} strokeLinecap="round" opacity={0.5} />
    <line x1="40" y1="25" x2="40" y2="55" stroke={ACCENT.mustard} strokeWidth={2.5} strokeLinecap="round" opacity={0.5} />
    <line x1="55" y1="25" x2="55" y2="55" stroke={ACCENT.mustard} strokeWidth={2.5} strokeLinecap="round" opacity={0.5} />
  </svg>,
];

export default function NetworkSection() {
  const { t } = useI18n();
  const [tooltip, setTooltip] = useState<{
    code: string;
    name: string;
    desc: string;
    status: string;
    x: number;
    y: number;
  } | null>(null);

  const orgs = ORG_META.map((meta, i) => ({
    ...meta,
    name: t.network.orgs[i].name,
    desc: t.network.orgs[i].desc,
  }));

  const partnerItems = t.network.partnerItems.map((item, i) => ({
    ...item,
    diagram: PARTNER_DIAGRAMS[i],
  }));

  useEffect(() => {
    const handleClick = () => setTooltip(null);
    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  const handleCellHover = useCallback((org: (typeof orgs)[number], clientX: number, clientY: number) => {
    setTooltip({ code: org.code, name: org.name, desc: org.desc, status: org.status, x: clientX, y: clientY });
  }, []);

  const handleCellLeave = useCallback(() => {
    setTooltip(null);
  }, []);

  return (
    <section className="relative w-full bg-surface py-32 md:py-36 overflow-hidden blueprint-grid">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <div className="relative w-full h-[1.5px] mb-14">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-text/20 to-transparent" />
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-coral/80 rotate-45" />
          </div>
          <span className="block font-sans text-[clamp(1.8rem,4vw,3rem)] text-text font-bold tracking-[-0.02em] text-center uppercase leading-[1.1]">
            {t.network.title}
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.15 }}
          className="mt-16 flex flex-col md:flex-row gap-12 md:gap-16"
        >
          {/* Partner Matrix */}
          <div className="w-full md:w-[38%] flex-shrink-0 space-y-10">
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="block font-mono text-[11px] tracking-[0.15em] text-coral/80 uppercase"
            >
              _partner_matrix
            </motion.span>
            {partnerItems.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: 0.25 + idx * 0.1, ease: "easeOut" }}
                className="flex items-start gap-6"
              >
                <div className="w-24 h-24 flex-shrink-0">
                  {item.diagram}
                </div>
                <div className="min-w-0">
                  <h3 className="font-sans text-sm font-bold text-text uppercase tracking-wide">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-base leading-relaxed text-muted">
                    {item.text}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Organization Grid */}
          <div className="w-full md:flex-1">
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="block font-mono text-[11px] tracking-[0.15em] text-coral/80 uppercase mb-6"
            >
              _organization_grid &mdash; {orgs.length} nodes
            </motion.span>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-40px" }}
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.025 } },
              }}
              className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 md:gap-5"
            >
              {orgs.map((org, i) => (
                <motion.div
                  key={org.code}
                  variants={{
                    hidden: { opacity: 0, y: 12 },
                    visible: { opacity: 1, y: 0, transition: { duration: 0.35, ease: "easeOut" } },
                  }}
                  className="aspect-square cursor-pointer group relative border border-border/25"
                  onMouseEnter={(e) => handleCellHover(org, e.clientX, e.clientY)}
                  onClick={(e) => {
                    e.stopPropagation();
                    if (tooltip?.code === org.code) {
                      handleCellLeave();
                    } else {
                      handleCellHover(org, e.clientX, e.clientY);
                    }
                  }}
                  onMouseLeave={handleCellLeave}
                >
                  <div className={`relative w-full h-full p-1.5 bg-surface/60 border border-border/15 rounded-sm transition-transform duration-200 group-hover:scale-[1.08] group-hover:shadow-lg ${org.status === "inactive" ? "opacity-50" : ""}`}>
                    <CellArt index={i} />
                    <span className="absolute inset-0 flex items-center justify-center font-mono text-[clamp(0.65rem,2vw,1rem)] font-bold text-text tracking-[0.08em] pointer-events-none drop-shadow-[0_0_4px_#EFECE4]">
                      {org.code}
                    </span>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            <div className="relative w-full h-[1.5px] my-10">
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-text/15 to-transparent" />
            </div>
            <SolidarityMap embedded />
            <span className="block font-mono text-[11px] tracking-[0.15em] text-coral/80 text-center uppercase mb-6">
              _solidarity_map // 6 cities
            </span>
          </div>
        </motion.div>
      </div>

      <AnimatePresence>
        {tooltip && (
          <Tooltip
            code={tooltip.code}
            name={tooltip.name}
            desc={tooltip.desc}
            status={tooltip.status}
            x={tooltip.x}
            y={tooltip.y}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
