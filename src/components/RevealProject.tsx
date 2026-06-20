"use client";

import { motion } from "motion/react";
import type { Project } from "@/lib/projects";

export default function RevealProject({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{
        duration: 0.7,
        delay: (index % 3) * 0.07,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="group overflow-hidden rounded-2xl border border-line bg-bg-soft"
    >
      <div
        className="relative aspect-[4/3] overflow-hidden"
        style={{ background: project.reel }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <span className="absolute left-4 top-4 rounded-full bg-bg/60 px-3 py-1 font-mono text-xs text-fg backdrop-blur">
          {project.year}
        </span>
        <div className="absolute inset-0 grid place-items-center">
          <span className="grid h-12 w-12 place-items-center rounded-full border border-white/40 text-white opacity-0 transition-opacity duration-500 group-hover:opacity-100">
            ▶
          </span>
        </div>
      </div>
      <div className="p-5">
        <h3 className="font-display text-lg font-600">{project.title}</h3>
        <p className="mt-1 text-sm text-muted">{project.kind}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {project.tags.map((t) => (
            <span
              key={t}
              className="rounded-full border border-line px-2.5 py-0.5 font-mono text-[11px] text-faint"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  );
}
