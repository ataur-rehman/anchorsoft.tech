"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { products } from "@/lib/products";
import { stories } from "@/lib/stories";
import { GoArrow } from "./go-arrow";
import { LiveVisual } from "./live-visuals";
import { SiteLink } from "./site-link";

/**
 * The work as a big index. On wide screens the live demo of the row you point
 * at plays in its own panel beside the list, so it never covers any text; on
 * phones each row shows its demo inline.
 */
export function WorkIndex() {
  const [hover, setHover] = useState(stories[0].slug);
  const active = stories.find((s) => s.slug === hover) ?? stories[0];

  return (
    <div className="grid grid-cols-1 gap-10 xl:grid-cols-12 xl:gap-12">
      <ol className="m-0 list-none border-t border-ink p-0 xl:col-span-7">
        {stories.map((s, i) => {
          const p = products.find((o) => o.slug === s.slug)!;
          const on = s.slug === active.slug;
          return (
            <li key={s.slug} className="border-b border-ink">
              <SiteLink
                href={`/work/${s.slug}`}
                onPointerEnter={() => setHover(s.slug)}
                onFocus={() => setHover(s.slug)}
                className="group grid grid-cols-[auto_1fr_auto] items-start gap-x-6 gap-y-5 py-8 text-ink no-underline md:py-10"
              >
                <span className="pt-3 font-mono text-sm text-graphite">0{i + 1}</span>
                <span className="flex min-w-0 flex-col gap-4">
                  <span className="relative self-start">
                    <span className={`block text-[56px] leading-[0.95] font-medium tracking-[-0.045em] transition-transform duration-500 ease-out md:text-[clamp(64px,7vw,88px)] ${on ? "xl:translate-x-3" : ""}`}>
                      {s.name}
                    </span>
                    <span
                      className={`absolute -bottom-2 left-0 h-[3px] w-full origin-left transition-transform duration-500 ease-out ${on ? "xl:scale-x-100" : ""} scale-x-0 group-hover:scale-x-100`}
                      style={{ background: s.color === "#0b1220" ? "#10b981" : s.color }}
                    />
                  </span>
                  <span className="flex max-w-[460px] flex-col gap-1.5">
                    <span className="font-mono text-sm text-graphite">{s.kind}</span>
                    <span className="text-lg leading-snug">{s.what}</span>
                    <span className="flex items-center gap-2 text-sm text-graphite">
                      <span className={p.status === "working" ? "size-2 rounded-full bg-[#22c55e]" : "size-2 rounded-full bg-[#f59e0b]"} />
                      {p.status === "working" ? "Working product" : "Designed, build planned"}
                    </span>
                  </span>
                </span>
                <span className="hidden shrink-0 pt-2 md:flex">
                  <span className={`grid size-14 place-items-center rounded-full text-white transition-all duration-300 group-hover:rotate-45 ${on ? "xl:rotate-45" : ""}`} style={{ background: on ? s.color : "#0f1012" }}>
                    <GoArrow />
                  </span>
                </span>
                <span className="col-span-3 block h-[280px] rounded-3xl p-4 sm:h-[360px] md:h-[400px] xl:hidden" style={{ background: s.color }}>
                  <LiveVisual slug={s.slug} dark />
                </span>
              </SiteLink>
            </li>
          );
        })}
      </ol>

      <div aria-hidden="true" className="hidden xl:col-span-5 xl:block">
        <div className="sticky top-28">
          <motion.div
            className="relative h-[400px] overflow-hidden rounded-[28px] p-5 shadow-[0_40px_80px_-40px_rgba(0,0,0,0.45)]"
            animate={{ background: active.color }}
            transition={{ duration: 0.5 }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={active.slug}
                className="size-full"
                initial={{ opacity: 0, y: 24, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -24, scale: 0.96 }}
                transition={{ type: "spring", stiffness: 260, damping: 26 }}
              >
                <LiveVisual slug={active.slug} dark />
              </motion.div>
            </AnimatePresence>
          </motion.div>
          <div className="mt-4 flex items-center justify-between font-mono text-sm text-graphite">
            <span>{active.name} · running live</span>
            <span className="flex gap-1.5">
              {stories.map((s) => (
                <span key={s.slug} className="h-1.5 w-6 rounded-full transition-colors" style={{ background: s.slug === active.slug ? active.color : "#d9d9d4" }} />
              ))}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
