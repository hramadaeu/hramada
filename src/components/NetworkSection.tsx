import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useI18n } from "../i18n";
import { ACCENT } from "../constants/colors";
import SolidarityMap from "./SolidarityMap";
import CellArt from "./CellArt";
import Tooltip from "./Tooltip";
import Divider from "./Divider";

const ORG_META = [
  { code: "MH", status: "active" as const },
  { code: "FT", status: "active" as const },
  { code: "BQ", status: "active" as const },
  { code: "PM", status: "inactive" as const },
  { code: "YH", status: "inactive" as const },
];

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

interface TooltipState {
  code: string;
  name: string;
  desc: string;
  status: "active" | "inactive";
  x: number;
  y: number;
}

export default function NetworkSection() {
  const { t } = useI18n();
  const [tooltip, setTooltip] = useState<TooltipState | null>(null);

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

  const showTooltip = (org: (typeof orgs)[number], clientX: number, clientY: number) => {
    setTooltip({ code: org.code, name: org.name, desc: org.desc, status: org.status, x: clientX, y: clientY });
  };

  const hideTooltip = () => {
    setTooltip(null);
  };

  return (
    <section className="relative w-full bg-surface py-32 md:py-36 overflow-hidden blueprint-grid">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <Divider className="mb-14" />
          <h2 className="block font-sans text-[clamp(1.8rem,4vw,3rem)] text-text font-bold tracking-[-0.02em] text-center uppercase leading-[1.1]">
            {t.network.title}
          </h2>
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
                <motion.button
                  key={org.code}
                  variants={{
                    hidden: { opacity: 0, y: 12 },
                    visible: { opacity: 1, y: 0, transition: { duration: 0.35, ease: "easeOut" } },
                  }}
                  className="aspect-square cursor-pointer group relative border border-border/25 text-left bg-transparent p-0"
                  onMouseEnter={(e) => showTooltip(org, e.clientX, e.clientY)}
                  onClick={(e) => {
                    e.stopPropagation();
                    if (tooltip?.code === org.code) {
                      hideTooltip();
                    } else {
                      showTooltip(org, e.clientX, e.clientY);
                    }
                  }}
                  onMouseLeave={hideTooltip}
                  onFocus={(e) => showTooltip(org, e.clientX, e.clientY)}
                  onBlur={hideTooltip}
                >
                  <div className={`w-full h-full p-1.5 bg-surface/60 border border-border/15 rounded-sm transition-transform duration-200 group-hover:scale-[1.08] group-hover:shadow-lg ${org.status === "inactive" ? "opacity-50" : ""}`}>
                    <CellArt index={i} />
                    <span className="absolute inset-0 flex items-center justify-center font-mono text-[clamp(0.65rem,2vw,1rem)] font-bold text-text tracking-[0.08em] pointer-events-none drop-shadow-[0_0_4px_#EFECE4]">
                      {org.code}
                    </span>
                  </div>
                </motion.button>
              ))}
            </motion.div>

            <Divider className="my-10" muted />
            <h3 className="block font-mono text-[11px] tracking-[0.15em] text-coral/80 text-center uppercase mb-6">
              _solidarity_map // 6 cities
            </h3>
            <SolidarityMap embedded />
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
