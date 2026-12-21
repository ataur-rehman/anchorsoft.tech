"use client";

import { AnimatePresence, motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export type Screen = { label: string; src?: string; node?: React.ReactNode };

const MS = 4200;

/**
 * A product window that tours its screens: tabs advance on their own with a
 * progress line, and the screen slides in. Click a tab to stay on it.
 */
export function ScreenGallery({ screens, accent, url }: { screens: Screen[]; accent: string; url: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-15% 0px" });
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!inView || paused) return;
    const id = setTimeout(() => setI((n) => (n + 1) % screens.length), MS);
    return () => clearTimeout(id);
  }, [i, inView, paused, screens.length]);

  const s = screens[i];
  return (
    <div ref={ref} className="flex flex-col gap-4">
      <div className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] md:mx-0 md:px-0 [&::-webkit-scrollbar]:hidden" role="tablist" aria-label="Product screens">
        {screens.map((sc, n) => {
          const on = n === i;
          return (
            <button
              key={sc.label}
              type="button"
              role="tab"
              aria-selected={on}
              onClick={() => {
                setI(n);
                setPaused(true);
              }}
              className={cn(
                "relative shrink-0 cursor-pointer overflow-hidden rounded-full px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors duration-200",
                on ? "bg-ink text-white" : "bg-white text-graphite ring-1 ring-line hover:text-ink",
              )}
            >
              {sc.label}
              {on && !paused && (
                <motion.span
                  key={`p-${i}`}
                  className="absolute inset-x-0 bottom-0 h-0.5 origin-left"
                  style={{ background: accent }}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: inView ? 1 : 0 }}
                  transition={{ duration: MS / 1000, ease: "linear" }}
                />
              )}
            </button>
          );
        })}
      </div>

      <div className="overflow-hidden rounded-[20px] bg-white shadow-[0_40px_80px_-40px_rgba(15,16,18,0.45)] ring-1 ring-line">
        <div className="flex items-center gap-2 border-b border-line bg-sand/60 px-4 py-2.5">
          <span className="size-2.5 rounded-full bg-[#ff5f57]" />
          <span className="size-2.5 rounded-full bg-[#febc2e]" />
          <span className="size-2.5 rounded-full bg-[#28c840]" />
          <span className="ml-3 truncate rounded-md bg-white px-3 py-1 font-mono text-xs text-graphite">{`${url.split("/")[0]}/${s.label.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")}`}</span>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden bg-[#f8fafc] md:aspect-[16/10]">
          <AnimatePresence initial={false} mode="popLayout">
            <motion.div
              key={s.label}
              className="absolute inset-0"
              initial={{ opacity: 0, x: 60, scale: 0.98 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -60, scale: 0.98 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              {s.src ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={s.src} alt={`${s.label} screen`} className="size-full object-cover object-top max-md:absolute max-md:top-0 max-md:left-0 max-md:h-auto max-md:w-[170%] max-md:max-w-none" />
              ) : (
                <div className="size-full max-md:absolute max-md:top-0 max-md:left-0 max-md:w-[170%]">{s.node}</div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
