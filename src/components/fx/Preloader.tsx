"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useAnimationFrame } from "motion/react";

export default function Preloader() {
  const [done, setDone] = useState(false);
  const [count, setCount] = useState(0);
  const [start, setStart] = useState<number | null>(null);
  const [skip, setSkip] = useState(false);

  useEffect(() => {
    if (
      sessionStorage.getItem("mov_intro") === "1" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setSkip(true);
      return;
    }
    document.documentElement.style.overflow = "hidden";
    setStart(performance.now());
  }, []);

  useAnimationFrame((t) => {
    if (skip || done || start === null) return;
    const elapsed = t - start;
    const duration = 1700;
    const p = Math.min(1, elapsed / duration);
    // easeOutExpo
    const eased = p === 1 ? 1 : 1 - Math.pow(2, -10 * p);
    setCount(Math.round(eased * 100));
    if (p >= 1) {
      setDone(true);
      sessionStorage.setItem("mov_intro", "1");
      document.documentElement.style.overflow = "";
    }
  });

  if (skip) return null;

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[120] flex flex-col items-center justify-center bg-bg"
          exit={{ y: "-100%" }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-3"
          >
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-accent text-base font-bold text-bg">
              m
            </span>
            <span className="font-display text-lg font-700 tracking-tight">
              Социальное кино
            </span>
          </motion.div>

          <div className="mt-10 w-[min(70vw,28rem)]">
            <div className="mb-3 flex items-end justify-between font-mono text-xs uppercase tracking-widest text-faint">
              <span>Загрузка выставки</span>
              <span className="font-display text-4xl text-fg md:text-5xl">
                {count}
              </span>
            </div>
            <div className="h-px w-full bg-line">
              <motion.div
                className="h-px bg-accent"
                style={{ width: `${count}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
