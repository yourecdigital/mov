"use client";

import dynamic from "next/dynamic";
import { motion } from "motion/react";

const HeroVideoScene = dynamic(() => import("./three/HeroVideoScene"), {
  ssr: false,
});

export default function Landing() {
  return (
    <section className="relative h-dvh w-full overflow-hidden">
      <div className="absolute inset-0">
        <HeroVideoScene />
      </div>

      {/* minimal copy */}
      <div className="container-x pointer-events-none relative z-10 flex h-full flex-col justify-end pb-10 md:pb-14">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-end justify-between gap-6"
        >
          <p className="display max-w-md text-2xl md:text-4xl">
            Социальное кино<span className="text-accent">.</span>
          </p>
          <p className="hidden max-w-[16rem] text-right text-sm text-muted sm:block">
            Lorem ipsum — витрина лучших.
          </p>
        </motion.div>
      </div>

      {/* corner meta */}
      <div className="container-x pointer-events-none absolute inset-x-0 top-24 z-10 flex justify-between font-mono text-[11px] uppercase tracking-widest text-faint">
        <span>mov.social</span>
        <span>© 2026</span>
      </div>
    </section>
  );
}
