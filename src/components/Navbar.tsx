import { motion } from "framer-motion";
import { useI18n } from "../i18n";
import LocaleSwitcher from "./LocaleSwitcher";
import Divider from "./Divider";

export default function Navbar() {
  const { t } = useI18n();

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

        <LocaleSwitcher />
      </div>

      <Divider />
    </motion.nav>
  );
}
