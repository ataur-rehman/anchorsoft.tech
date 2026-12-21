"use client";

import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";
import { useState } from "react";
import { products } from "@/lib/products";
import { stories } from "@/lib/stories";
import { GoArrow } from "./go-arrow";
import { LiveVisual } from "./live-visuals";
import { SiteLink } from "./site-link";

/**
 * The work as a big index. Hover a row and its live demo floats beside the
 * pointer; on phones each row shows its demo inline.
 */
export function WorkIndex() {
  const [hover, setHover] = useState<string | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 26 });
  const sy = useSpring(y, { stiffness: 220, damping: 26 });
  const active = stories.find((s) => s.slug === hover);

  return (
    <div
      className="relative"
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        x.set(e.clientX - r.left);
        y.set(e.clientY - r.top);
      }}
      onPointerLeave={() => setHover(null)}
    >
      <ol className="m-0 list-none border-t border-ink p-0">
        {stories.map((s, i) => {
          const p = products.find((o) => o.slug === s.slug)!;
          return (
            <li key={s.slug} className="border-b border-ink">
              <SiteLink
                href={`/work/${s.slug}`}
                onPointerEnter={() => setHover(s.slug)}
                className="group grid grid-cols-1 items-center gap-4 py-8 text-ink no-underline md:grid-cols-12 md:py-12"
              >
                <span className="font-mono text-sm text-graphite md:col-span-1">0{i + 1}</span>
                <span className="relative md:col-span-6">
                  <span className="block text-[56px] leading-[0.95] font-medium tracking-[-0.045em] transition-transform duration-500 ease-out group-hover:translate-x-4 md:text-[104px]">
                    {s.name}
                  </span>
                  <span
                    className="absolute -bottom-2 left-0 h-[3px] w-full origin-left scale-x-0 transition-transform duration-500 ease-out group-hover:scale-x-100"
                    style={{ background: s.color === "#0b1220" ? "#10b981" : s.color }}
                  />
                </span>
                <span className="flex flex-col gap-2 md:col-span-4">
                  <span className="font-mono text-sm text-graphite">{s.kind}</span>
                  <span className="text-lg leading-snug">{s.what}</span>
                  <span className="flex items-center gap-2 text-sm text-graphite">
                    <span className={p.status === "working" ? "size-2 rounded-full bg-[#22c55e]" : "size-2 rounded-full bg-[#f59e0b]"} />
                    {p.status === "working" ? "Working product" : "Designed, build planned"}
                  </span>
                </span>
                <span className="hidden justify-end md:col-span-1 md:flex">
                  <span className="grid size-14 place-items-center rounded-full bg-ink text-white transition-transform duration-300 group-hover:rotate-45">
                    <GoArrow />
                  </span>
                </span>
                <span className="block h-[260px] rounded-3xl p-4 md:hidden" style={{ background: s.color }}>
                  <LiveVisual slug={s.slug} dark />
                </span>
              </SiteLink>
            </li>
          );
        })}
      </ol>

      <AnimatePresence>
        {active && (
          <motion.div
            key="preview"
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-0 z-10 hidden h-[300px] w-[440px] rounded-3xl p-4 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.5)] md:block"
            style={{ x: sx, y: sy, translateX: "-30%", translateY: "-115%", background: active.color }}
            initial={{ opacity: 0, scale: 0.7, rotate: -6 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, scale: 0.7, rotate: 6 }}
            transition={{ type: "spring", stiffness: 300, damping: 24 }}
          >
            <AnimatePresence mode="wait">
              <motion.div key={active.slug} className="size-full" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }}>
                <LiveVisual slug={active.slug} dark />
              </motion.div>
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
