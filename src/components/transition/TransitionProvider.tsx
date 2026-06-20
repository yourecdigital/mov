"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import { motion } from "motion/react";

const COLS = 6;
const COVER_S = 0.5;
const STAGGER_S = 0.06;
const TOTAL_MS = (COVER_S + STAGGER_S * (COLS - 1)) * 1000;

type Phase = "idle" | "cover" | "reveal";

const Ctx = createContext<{ navigate: (href: string) => void }>({
  navigate: () => {},
});

export const useTransitionNav = () => useContext(Ctx);

export default function TransitionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [phase, setPhase] = useState<Phase>("idle");
  const pendingRef = useRef<string | null>(null);
  const firstRender = useRef(true);

  const navigate = useCallback(
    (href: string) => {
      if (pendingRef.current) return;
      pendingRef.current = href;
      setPhase("cover");
      window.setTimeout(() => router.push(href), TOTAL_MS);
    },
    [router],
  );

  // After the new route mounts, play the reveal.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    if (!pendingRef.current) return;
    window.scrollTo(0, 0);
    setPhase("reveal");
    const t = window.setTimeout(() => {
      setPhase("idle");
      pendingRef.current = null;
    }, TOTAL_MS + 60);
    return () => window.clearTimeout(t);
  }, [pathname]);

  // Intercept internal link clicks to play the wipe (capture phase so Next's
  // Link sees defaultPrevented and skips its own navigation).
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (
        e.defaultPrevented ||
        e.button !== 0 ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey
      )
        return;
      const anchor = (e.target as HTMLElement | null)?.closest("a");
      if (!anchor) return;
      const target = anchor.getAttribute("target");
      const href = anchor.getAttribute("href");
      if (!href || (target && target !== "_self")) return;
      if (
        href.startsWith("#") ||
        href.startsWith("mailto:") ||
        href.startsWith("tel:")
      )
        return;
      let url: URL;
      try {
        url = new URL(href, window.location.href);
      } catch {
        return;
      }
      if (url.origin !== window.location.origin) return;
      if (url.pathname === window.location.pathname) return;
      e.preventDefault();
      navigate(url.pathname + url.search + url.hash);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [navigate]);

  const active = phase !== "idle";

  return (
    <Ctx.Provider value={{ navigate }}>
      {children}

      <div
        aria-hidden
        className="fixed inset-0 z-[200] flex"
        style={{ pointerEvents: active ? "auto" : "none" }}
      >
        {Array.from({ length: COLS }).map((_, i) => (
          <motion.div
            key={i}
            className="h-full flex-1 bg-bg"
            initial={false}
            animate={{ scaleY: phase === "cover" ? 1 : 0 }}
            transition={{
              duration: COVER_S,
              ease: [0.76, 0, 0.24, 1],
              delay: phase === "idle" ? 0 : i * STAGGER_S,
            }}
            style={{ transformOrigin: phase === "reveal" ? "bottom" : "top" }}
          />
        ))}

        <motion.div
          className="absolute inset-0 grid place-items-center"
          animate={{ opacity: phase === "cover" ? 1 : 0 }}
          transition={{ duration: 0.25 }}
        >
          <span className="grid h-10 w-10 place-items-center rounded-lg bg-accent text-lg font-bold text-bg">
            m
          </span>
        </motion.div>
      </div>
    </Ctx.Provider>
  );
}
