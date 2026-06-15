import { useI18n } from "../i18n";
import LocaleSwitcher from "./LocaleSwitcher";
import Divider from "./Divider";

const githubLink = "https://github.com/hramadaeu";
const emailLink = "mailto:info@hramada.eu";

export default function Footer() {
  const { t } = useI18n();

  return (
    <footer className="relative w-full bg-surface overflow-hidden blueprint-grid">
      <Divider muted />
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 md:py-16">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col items-center md:items-start gap-2">
            <span className="font-sans text-xs font-bold tracking-[0.3em] text-text/50 uppercase">
              {t.nav.logo}
            </span>
          </div>

          <LocaleSwitcher />

          <div className="flex items-center gap-6">
            <a
              href={githubLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Foundation Hramada on GitHub (opens in new tab)"
              className="font-mono text-[10px] tracking-[0.2em] text-muted/70 uppercase transition-colors duration-300 hover:text-text/90"
            >
              GitHub
            </a>
            <span className="text-border/40 text-[8px]">&#x25C6;</span>
            <a
              href={emailLink}
              aria-label="Connect via email — info@hramada.eu"
              className="font-mono text-[10px] tracking-[0.2em] text-muted/70 uppercase transition-colors duration-300 hover:text-text/90"
            >
              Connect
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
