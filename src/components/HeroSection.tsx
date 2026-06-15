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

      <div
        className="absolute inset-0 z-[1]"
        style={{
          backgroundImage: [
            "linear-gradient(rgba(28,27,30,0.12) 1px, transparent 1px)",
            "linear-gradient(90deg, rgba(28,27,30,0.12) 1px, transparent 1px)",
            "linear-gradient(rgba(28,27,30,0.06) 1px, transparent 1px)",
            "linear-gradient(90deg, rgba(28,27,30,0.06) 1px, transparent 1px)",
          ].join(", "),
          backgroundSize: "60px 60px, 60px 60px, 20px 20px, 20px 20px",
          maskImage:
            "linear-gradient(to right, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.5) 40%, rgba(0,0,0,0.85) 100%)",
          WebkitMaskImage:
            "linear-gradient(to right, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.5) 40%, rgba(0,0,0,0.85) 100%)",
        }}
      />

      <header><Navbar /></header>

      <div className="relative z-10 flex h-full flex-col justify-center px-6 md:px-0 pt-14">
        <div className="ml-6 md:ml-24 lg:ml-32 max-w-3xl">
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="block mb-4 font-mono text-[11px] tracking-[0.15em] text-coral/80 uppercase"
          >
            _id.SOLIDARITY.25.03
          </motion.span>

          <h1 className="font-sans text-[clamp(2.8rem,9vw,6.5rem)] font-bold leading-[1.1] tracking-[-0.02em] text-text uppercase">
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
            className="mt-4 max-w-2xl text-base leading-relaxed text-muted md:text-lg"
          >
            {t.hero.subheading}
          </motion.p>

          <div className="mt-10">
            <CTAButton />
          </div>
        </div>
      </div>
    </section>
  );
}
