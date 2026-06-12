import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useI18n, locales, type Locale } from "../i18n";

const localeLabels: Record<Locale, string> = {
  en: "En",
  be: "Be",
  pl: "Pl",
  ru: "Ru",
  fr: "Fr",
  es: "Es",
  de: "De",
};

export default function Navbar() {
  const { locale, setLocale, t } = useI18n();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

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

      <div ref={ref} className="relative">
        <button
          onClick={() => setOpen(!open)}
          className="font-mono text-[11px] font-medium tracking-wider text-text/60 uppercase transition-colors duration-300 hover:text-text/90"
        >
          {localeLabels[locale]}
          <span className="ml-1 text-text/30">{open ? "▴" : "▾"}</span>
        </button>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.15 }}
              className="absolute right-0 top-full mt-2 min-w-[72px] rounded-md border border-border bg-surface py-1 shadow-lg"
            >
              {locales.map((code) => (
                <button
                  key={code}
                  onClick={() => {
                    setLocale(code);
                    setOpen(false);
                  }}
                  className={`block w-full px-3 py-1.5 text-left font-mono text-[11px] uppercase tracking-wider transition-colors duration-150 ${
                    code === locale
                      ? "text-text"
                      : "text-text/50 hover:text-text/80 hover:bg-border/40"
                  }`}
                >
                  {localeLabels[code]}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
}
