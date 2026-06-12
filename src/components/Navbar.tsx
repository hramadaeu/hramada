import { motion } from "framer-motion";
import { useI18n } from "../i18n";

export default function Navbar() {
  const { locale, setLocale, t } = useI18n();

  const isEn = locale === "en";
  const toggleLang = () => setLocale(isEn ? "be" : "en");

  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-20 flex items-center justify-between px-6 py-5 md:px-12"
    >
      <span className="font-sans text-xs font-bold tracking-[0.3em] text-text/80 uppercase">
        {t.nav.logo}
      </span>
      <button
        onClick={toggleLang}
        className="font-mono text-[11px] font-medium tracking-wider text-text/60 uppercase transition-colors duration-300 hover:text-text/90"
      >
        <span className={isEn ? "text-text/90" : "text-text/40"}>En</span>
        <span className="mx-1 text-text/30">/</span>
        <span className={!isEn ? "text-text/90" : "text-text/40"}>By</span>
      </button>
    </motion.nav>
  );
}
