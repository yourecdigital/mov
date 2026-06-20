"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";

const LINKS = [
  { href: "/creators", label: "Креаторы", meta: "таланты" },
  { href: "/projects", label: "Проекты", meta: "работы" },
  { href: "/contact", label: "Связь", meta: "контакты" },
];

const COLS = 8;
const ROWS = 5;
const TILES = COLS * ROWS;

export default function Nav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // lock scroll while menu is open
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  // close on route change
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  if (pathname.startsWith("/admin")) return null;

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-[120] mix-blend-difference">
        <div className="container-x flex h-16 items-center justify-between md:h-20">
          <Link href="/" className="flex items-center gap-2.5 text-white">
            <span className="grid h-7 w-7 place-items-center rounded-md bg-white text-[13px] font-bold text-black">
              m
            </span>
            <span className="font-display text-sm font-700 tracking-tight">
              Социальное кино
            </span>
          </Link>

          <button
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Закрыть меню" : "Открыть меню"}
            data-cursor
            className="grid grid-cols-3 gap-[3px] p-1 text-white"
          >
            {Array.from({ length: 9 }).map((_, i) => (
              <motion.span
                key={i}
                className="block h-1 w-1 bg-white"
                animate={{
                  scale: open ? 0.6 : 1,
                  opacity: open ? 0.5 : 1,
                  borderRadius: open ? 9 : 0,
                }}
                transition={{ duration: 0.3, delay: i * 0.015 }}
              />
            ))}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[110] flex flex-col bg-bg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.35, delay: 0.05 } }}
            transition={{ duration: 0.2 }}
          >
            {/* squares grid backdrop */}
            <motion.div
              className="absolute inset-0 grid"
              style={{
                gridTemplateColumns: `repeat(${COLS}, 1fr)`,
                gridTemplateRows: `repeat(${ROWS}, 1fr)`,
              }}
              initial="hidden"
              animate="show"
              exit="hidden"
              variants={{
                show: { transition: { staggerChildren: 0.012 } },
                hidden: { transition: { staggerChildren: 0.006, staggerDirection: -1 } },
              }}
            >
              {Array.from({ length: TILES }).map((_, i) => (
                <motion.span
                  key={i}
                  className="border border-line/60 bg-bg-soft"
                  variants={{
                    hidden: { opacity: 0, scale: 0.4 },
                    show: { opacity: 1, scale: 1 },
                  }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                />
              ))}
            </motion.div>

            {/* links */}
            <nav className="container-x relative z-10 flex flex-1 flex-col justify-center gap-2 md:gap-4">
              {LINKS.map((l, i) => (
                <motion.div
                  key={l.href}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  transition={{
                    duration: 0.6,
                    delay: 0.25 + i * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  <Link
                    href={l.href}
                    className="group flex items-baseline gap-4 md:gap-8"
                  >
                    <span className="font-mono text-xs text-faint">
                      0{i + 1}
                    </span>
                    <span className="display text-5xl text-muted transition-colors duration-300 group-hover:text-fg md:text-8xl">
                      {l.label}
                    </span>
                    <span className="hidden font-mono text-xs uppercase tracking-widest text-faint sm:block">
                      {l.meta}
                    </span>
                  </Link>
                </motion.div>
              ))}
            </nav>

            <div className="container-x relative z-10 flex items-center justify-between pb-8 font-mono text-xs text-faint">
              <span>mov.social © 2026</span>
              <span>Социальное кино</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
