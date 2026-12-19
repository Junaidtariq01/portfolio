"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { ArrowDown, ArrowUpRight, Code2, Cpu, Sparkles } from "lucide-react";
import { MagneticButton } from "@/components/ui/MotionPrimitives";

type HeroContent = { name: string; availability: string; headlineStart: string; headlineAccent: string; headlineEnd: string; roles: string[]; introduction: string; primaryButton: string; secondaryButton: string; image: string; badges: { title: string; subtitle: string }[] };

const Hero = ({ content }: { content: HeroContent }) => {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    setRoleIndex(0);
    const timer = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % content.roles.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, [content.roles.length]);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen pt-28 pb-16 lg:pt-24 lg:pb-12 flex flex-col justify-center items-center w-full"
      aria-labelledby="hero-heading"
    >
      <div className="px-4 sm:px-6 lg:px-0 flex flex-col-reverse lg:flex-row items-center justify-between gap-12 lg:gap-8 w-full lg:w-[85%] max-w-7xl mx-auto">
        {/* Text Content */}
        <div className="flex flex-col items-center lg:items-start text-center lg:text-left gap-6 max-w-xl">
          {/* Status glass pill */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="glass-pill inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
            </span>
            <span className="text-xs font-medium tracking-wide text-[var(--text-body)]">
              {content.availability}
            </span>
          </motion.div>

          {/* Main Headline */}
          <motion.div
            initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-3"
          >
            <p className="text-sm sm:text-base font-semibold uppercase tracking-[0.22em] text-[var(--accent)]">
              {content.name}
            </p>
            <h1
              id="hero-heading"
              className="text-4xl sm:text-5xl md:text-6xl xl:text-7xl font-extrabold tracking-tight leading-[1.08] text-[var(--text-heading)]"
            >
              {content.headlineStart}{" "}
              <span className="text-gradient">{content.headlineAccent}</span>{" "}
              {content.headlineEnd}
            </h1>
          </motion.div>

          {/* Animated Role Cycle */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.18 }}
            className="h-9 flex items-center gap-2 text-lg sm:text-xl font-semibold text-[var(--text-body)]"
            aria-live="polite"
          >
            <Sparkles className="w-5 h-5 text-[var(--accent-2)] shrink-0" />
            <div className="relative overflow-hidden h-8 min-w-[230px] text-center lg:text-left">
              <AnimatePresence mode="wait">
                <motion.span
                  key={content.roles[roleIndex]}
                  initial={{ y: 22, opacity: 0, filter: "blur(4px)" }}
                  animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                  exit={{ y: -22, opacity: 0, filter: "blur(4px)" }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="block whitespace-nowrap text-[var(--text-heading)]"
                >
                  {content.roles[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.25 }}
            className="text-sm sm:text-base leading-7 text-[var(--text-body)] max-w-md"
          >
            {content.introduction}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.34 }}
            className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2"
          >
            <MagneticButton
              onClick={() => scrollTo("portfolio")}
              ariaLabel="See my portfolio work"
              className="btn-gradient h-12 px-7 rounded-full text-sm font-bold inline-flex items-center gap-2"
            >
              <span>{content.primaryButton}</span>
              <ArrowUpRight className="w-4 h-4" />
            </MagneticButton>

            <motion.button
              type="button"
              onClick={() => scrollTo("contact")}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="btn-glass h-12 px-7 rounded-full text-sm font-semibold"
            >
              {content.secondaryButton}
            </motion.button>
          </motion.div>
        </div>

        {/* Visual / Illustration with Layered Glass Frame */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full max-w-[540px] flex justify-center items-center"
        >
          {/* Glow ring behind illustration */}
          <div
            aria-hidden="true"
            className="absolute inset-8 rounded-full blur-3xl opacity-35"
            style={{
              background:
                "conic-gradient(from 120deg, var(--accent), var(--accent-2), var(--accent-3), var(--accent))",
            }}
          />

          <div className="glass-panel relative rounded-[2rem] p-4 sm:p-6 w-full">
            <div className="relative aspect-[568/554] w-full max-h-[460px] mx-auto">
              <Image
                priority
                fill
                sizes="(max-width: 768px) 90vw, 520px"
                src={content.image}
                alt={`${content.name} portfolio hero image`}
                className="object-contain drop-shadow-2xl"
              />
            </div>

            {/* Floating Glass Badge 1 */}
            <div className="animate-float-bob glass-panel-strong hidden sm:flex items-center gap-2.5 px-4 py-2.5 rounded-2xl absolute -left-6 top-12">
              <span
                className="p-2 rounded-xl text-white"
                style={{
                  background:
                    "linear-gradient(135deg, var(--accent), var(--accent-2))",
                }}
              >
                <Code2 className="w-4 h-4" />
              </span>
              <div className="leading-tight">
                <p className="text-xs font-bold text-[var(--text-heading)]">
                  {content.badges[0]?.title}
                </p>
                <p className="text-[11px] text-[var(--text-muted)]">
                  {content.badges[0]?.subtitle}
                </p>
              </div>
            </div>

            {/* Floating Glass Badge 2 */}
            <div className="animate-float-bob-delayed glass-panel-strong hidden sm:flex items-center gap-2.5 px-4 py-2.5 rounded-2xl absolute -right-5 bottom-12">
              <span
                className="p-2 rounded-xl text-white"
                style={{
                  background:
                    "linear-gradient(135deg, var(--accent-2), var(--accent-3))",
                }}
              >
                <Cpu className="w-4 h-4" />
              </span>
              <div className="leading-tight">
                <p className="text-xs font-bold text-[var(--text-heading)]">
                  {content.badges[1]?.title}
                </p>
                <p className="text-[11px] text-[var(--text-muted)]">
                  {content.badges[1]?.subtitle}
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.button
        type="button"
        onClick={() => scrollTo("about")}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{
          opacity: { delay: 0.7, duration: 0.5 },
          y: { duration: 2.2, repeat: Infinity, ease: "easeInOut" },
        }}
        aria-label="Scroll to About section"
        className="mt-10 lg:mt-6 glass-pill h-10 w-10 rounded-full flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-heading)] hover:border-[var(--border-glass-hover)] transition-colors"
      >
        <ArrowDown className="w-4 h-4" />
      </motion.button>
    </section>
  );
};

export default Hero;
