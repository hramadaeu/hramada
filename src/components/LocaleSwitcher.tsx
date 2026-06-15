import { useEffect } from "react";
import { useI18n, locales } from "../i18n";

const localeLabels: Record<string, string> = {
  en: "En", be: "Be", pl: "Pl", ru: "Ru", fr: "Fr", es: "Es", de: "De",
};

export default function LocaleSwitcher() {
  const { locale, setLocale } = useI18n();

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  return (
    <div className="flex items-center gap-3">
      {locales.map((code, i) => (
        <span key={code} className="flex items-center gap-3">
          <button
            onClick={() => setLocale(code)}
            aria-current={code === locale ? "true" : undefined}
            aria-label={`Switch language to ${code === locale ? `current: ${localeLabels[code]}` : localeLabels[code]}`}
            className={`font-mono text-[10px] tracking-[0.2em] uppercase transition-colors duration-200 ${
              code === locale
                ? "text-text/80"
                : "text-muted/70 hover:text-text/80"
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
  );
}
