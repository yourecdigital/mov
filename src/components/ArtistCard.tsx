"use client";

import Link from "next/link";
import { motion } from "motion/react";
import type { Artist } from "@/lib/types";
import { CATEGORY_MAP } from "@/lib/types";

export default function ArtistCard({
  artist,
  index,
}: {
  artist: Artist;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay: (index % 3) * 0.07, ease: [0.16, 1, 0.3, 1] as const }}
    >
      <Link
        href={`/artists/${artist.slug}`}
        className="group block overflow-hidden rounded-2xl border border-line bg-bg-soft transition-colors duration-500 hover:border-faint"
      >
        <div
          className="relative aspect-[4/5] overflow-hidden"
          style={{ background: artist.reel }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

          {/* rank badge */}
          <div className="absolute left-4 top-4 flex items-center gap-2">
            <span className="rounded-full bg-bg/70 px-3 py-1 font-mono text-xs text-fg backdrop-blur">
              #{index + 1}
            </span>
            {artist.featured && (
              <span className="rounded-full bg-accent px-3 py-1 font-mono text-xs text-bg">
                ★ ТОП
              </span>
            )}
          </div>

          <span className="absolute right-4 top-4 rounded-full bg-bg/60 px-3 py-1 font-mono text-xs uppercase tracking-widest text-fg backdrop-blur">
            {CATEGORY_MAP[artist.category].short}
          </span>

          <div className="absolute inset-x-0 bottom-0 translate-y-2 p-5 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
            <div className="inline-flex items-center gap-2 rounded-full bg-fg px-4 py-2 text-sm font-600 text-bg">
              Смотреть профиль →
            </div>
          </div>
        </div>

        <div className="p-5">
          <h3 className="font-display text-lg font-600">{artist.name}</h3>
          <p className="mt-1 text-sm text-muted">{artist.title}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {artist.tags.slice(0, 3).map((t) => (
              <span
                key={t}
                className="rounded-full border border-line px-2.5 py-0.5 font-mono text-[11px] text-faint"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
