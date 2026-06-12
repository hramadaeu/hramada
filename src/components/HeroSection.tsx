import { motion } from "framer-motion";
import NetworkBackground from "./NetworkBackground";
import Navbar from "./Navbar";
import CTAButton from "./CTAButton";
import { useI18n } from "../i18n";

const wordVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      delay: 0.3 + i * 0.06,
      ease: [0.25, 0.1, 0.25, 1],
    },
  }),
};

export default function HeroSection() {
  const { t, locale } = useI18n();
  const headingWords = t.hero.heading.split(" ");

  return (
    <section className="relative h-screen w-full overflow-hidden bg-surface">
      <NetworkBackground />
      <Navbar />

      <div className="relative z-10 flex h-full flex-col justify-center px-6 md:px-0">
        <div className="ml-6 md:ml-24 lg:ml-32 max-w-3xl">
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="block mb-4 font-mono text-[11px] tracking-[0.15em] text-coral/80 uppercase"
          >
            _id.SOLIDARITY.2703
          </motion.span>

          <h1 className="font-sans text-[clamp(2.8rem,9vw,6.5rem)] font-bold leading-[1.05] tracking-[-0.02em] text-text uppercase">
            <span key={locale}>
              {headingWords.map((word, i) => (
                <motion.span
                  key={i}
                  custom={i}
                  variants={wordVariants}
                  initial="hidden"
                  animate="visible"
                  className="inline-block"
                >
                  {word}
                  {i < headingWords.length - 1 ? "\u00A0" : ""}
                </motion.span>
              ))}
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8, ease: "easeOut" }}
            className="mt-6 max-w-xl text-base leading-relaxed text-muted md:text-lg"
          >
            {t.hero.subheading}
          </motion.p>

          <div className="mt-10">
            <CTAButton />
          </div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-1"
        >
          <span className="h-8 w-px bg-gradient-to-b from-text/20 to-transparent" />
          <svg
            width="12"
            height="12"
            viewBox="0 0 12 12"
            fill="none"
            className="text-text/30"
          >
            <path d="M6 9L1 4h10L6 9z" fill="currentColor" />
          </svg>
        </motion.div>
      </motion.div>
    </section>
  );
}
