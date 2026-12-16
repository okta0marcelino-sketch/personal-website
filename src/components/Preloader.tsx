"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, type Variants } from "framer-motion";
import { markPreloaderDone } from "@/lib/preloader";

// Greetings cycled while the page loads; the first one stays a little longer.
const WORDS = ["Hello", "Halo", "Bonjour", "Ciao", "Olá", "やあ", "Hallå", "Guten Tag", "Hallo"];
const FIRST_WORD_MS = 1000;
const WORD_MS = 150;
const MAX_WAIT_MS = 6000;
const EASE = [0.76, 0, 0.24, 1] as const;

const fade: Variants = {
  initial: { opacity: 0 },
  enter: { opacity: 0.85, transition: { duration: 0.8, delay: 0.2 } },
};

const slideUp: Variants = {
  initial: { top: 0 },
  exit: { top: "-100vh", transition: { duration: 0.8, ease: EASE, delay: 0.2 } },
};

function Overlay({ size, percent, index }: { size: { w: number; h: number }; percent: number; index: number }) {
  const { w, h } = size;
  // The bottom edge bulges down while the panel slides up, then flattens out.
  const curved = `M0 0 L${w} 0 L${w} ${h} Q${w / 2} ${h + 300} 0 ${h} L0 0`;
  const flat = `M0 0 L${w} 0 L${w} ${h} Q${w / 2} ${h} 0 ${h} L0 0`;

  return (
    <motion.div
      variants={slideUp}
      initial="initial"
      exit="exit"
      className="fixed inset-x-0 z-[200] flex h-[100dvh] items-center justify-center bg-neutral-950"
      role="status"
      aria-live="polite"
      aria-label="Loading"
    >
      <motion.p
        variants={fade}
        initial="initial"
        animate="enter"
        className="absolute z-10 flex items-center text-4xl font-medium text-white md:text-6xl"
      >
        <span className="mr-3 block h-2.5 w-2.5 rounded-full bg-[oklch(var(--neon-primary))] md:h-3 md:w-3" />
        {WORDS[index]}
      </motion.p>

      <span className="absolute bottom-6 right-6 z-10 font-mono text-sm tabular-nums text-white/60 md:bottom-10 md:right-10 md:text-base">
        {String(percent).padStart(3, "0")}%
      </span>

      {w > 0 && (
        <svg className="pointer-events-none absolute top-0 h-[calc(100%+300px)] w-full" aria-hidden="true">
          <motion.path
            className="fill-neutral-950"
            initial={{ d: curved }}
            exit={{ d: flat, transition: { duration: 0.7, ease: EASE, delay: 0.3 } }}
          />
        </svg>
      )}
    </motion.div>
  );
}

export default function Preloader() {
  const [loading, setLoading] = useState(true);
  const [index, setIndex] = useState(0);
  const [percent, setPercent] = useState(0);
  const [size, setSize] = useState({ w: 0, h: 0 });

  // Track the viewport so the curved edge spans the full width.
  useEffect(() => {
    const measure = () => setSize({ w: window.innerWidth, h: window.innerHeight });
    const raf = requestAnimationFrame(measure);
    window.addEventListener("resize", measure);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", measure);
    };
  }, []);

  // Cycle the greetings.
  useEffect(() => {
    if (!loading || index >= WORDS.length - 1) return;
    const t = setTimeout(() => setIndex((i) => i + 1), index === 0 ? FIRST_WORD_MS : WORD_MS);
    return () => clearTimeout(t);
  }, [index, loading]);

  // Finish once the greetings have played and the page has loaded (or after MAX_WAIT_MS).
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const minMs = reduced ? 300 : FIRST_WORD_MS + WORD_MS * (WORDS.length - 1) + 200;
    const start = performance.now();
    let pageLoaded = document.readyState === "complete";
    let raf = 0;

    const onLoad = () => {
      pageLoaded = true;
    };
    window.addEventListener("load", onLoad);

    const tick = () => {
      const elapsed = performance.now() - start;
      const progress = Math.min(elapsed / minMs, 1);
      // Hold at 99% until the page has actually finished loading.
      const shown = pageLoaded ? Math.round(progress * 100) : Math.min(Math.round(progress * 100), 99);
      setPercent(shown);
      if ((progress >= 1 && pageLoaded) || elapsed >= MAX_WAIT_MS) {
        setPercent(100);
        setLoading(false);
        markPreloaderDone();
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("load", onLoad);
    };
  }, []);

  // Keep the page from scrolling behind the loader, and start at the top afterwards.
  useEffect(() => {
    if (loading) {
      document.body.style.overflow = "hidden";
      return;
    }
    document.body.style.overflow = "";
    window.scrollTo(0, 0);
  }, [loading]);

  return (
    <AnimatePresence mode="wait">
      {loading && <Overlay key="preloader" size={size} percent={percent} index={index} />}
    </AnimatePresence>
  );
}
