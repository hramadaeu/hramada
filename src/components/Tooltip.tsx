import { motion } from "framer-motion";
import { useI18n } from "../i18n";

interface TooltipProps {
  code: string;
  name: string;
  desc: string;
  status: "active" | "inactive";
  x: number;
  y: number;
}

export default function Tooltip({ code, name, desc, status, x, y }: TooltipProps) {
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
