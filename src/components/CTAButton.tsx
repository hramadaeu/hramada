import { motion } from "framer-motion";
import { useI18n } from "../i18n";
import { cn } from "../lib/utils";

interface CTAButtonProps {
  className?: string;
}

export default function CTAButton({ className }: CTAButtonProps) {
  const { t } = useI18n();

  return (
    <motion.a
      href="mailto:info@hramada.eu"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 1.0, ease: "easeOut" }}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      className={cn(
        "group relative inline-flex items-center gap-2 rounded-lg border border-terracotta bg-terracotta px-7 py-3",
        "text-sm font-medium text-white tracking-wider uppercase transition-all duration-500",
        "hover:bg-umber hover:border-umber hover:shadow-[0_4px_20px_-6px_#C87C5E]",
        className
      )}
    >
      <span className="relative z-10">{t.hero.cta}</span>
      <span className="relative z-10 transition-transform duration-300 group-hover:translate-x-1">
        →
      </span>
    </motion.a>
  );
}
