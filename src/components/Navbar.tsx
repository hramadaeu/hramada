import { motion } from "framer-motion";
import { useI18n, locales, type Locale, localeLabels } from "../i18n";

export default function Navbar() {
  const { locale, setLocale, t } = useI18n();

  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="absolute top-0 left-0 right-0 z-20"
    >
      <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-5 md:px-12">
        <span className="font-sans text-xs font-bold tracking-[0.3em] text-text/80 uppercase">
          {t.nav.logo}
        </span>

        <div className="flex flex-wrap items-center gap-3">
          {locales.map((code, i) => (
            <span key={code} className="flex items-center gap-3">
              <button
                onClick={() => setLocale(code)}
                className={`font-mono text-[10px] tracking-[0.2em] uppercase transition-colors duration-200 ${
                  code === locale
                    ? "text-text/80"
                    : "text-muted/30 hover:text-text/50"
                }`}
              >
                {localeLabels[code]}
              </button>
              {i < locales.length - 1 && (
                <span className="text-border/25 text-[6px]">&#x25C6;</span>
              )}
            </span>
          ))}
        </div>
      </div>

      <div className="h-[1.5px] bg-gradient-to-r from-transparent via-text/20 to-transparent" />
    </motion.nav>
  );
}
