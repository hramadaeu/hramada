import { useI18n, locales, type Locale, localeLabels } from "../i18n";

const githubLink = "https://github.com/hramadaeu";
const emailLink = "mailto:info@hramada.eu";

export default function Footer() {
  const { t, locale, setLocale } = useI18n();

  return (
    <footer className="relative w-full bg-surface overflow-hidden blueprint-grid">
      <div className="relative w-full h-[1.5px]">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-text/15 to-transparent" />
      </div>
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 md:py-16">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col items-center md:items-start gap-2">
            <span className="font-sans text-xs font-bold tracking-[0.3em] text-text/50 uppercase">
              {t.nav.logo}
            </span>
          </div>

          <div className="flex items-center gap-3">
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

          <div className="flex items-center gap-6">
            <a
              href={githubLink}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-[10px] tracking-[0.2em] text-muted/50 uppercase transition-colors duration-300 hover:text-text/70"
            >
              GitHub
            </a>
            <span className="text-border/40 text-[8px]">&#x25C6;</span>
            <a
              href={emailLink}
              className="font-mono text-[10px] tracking-[0.2em] text-muted/50 uppercase transition-colors duration-300 hover:text-text/70"
            >
              Connect
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
