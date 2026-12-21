"use client";

import { motion } from "motion/react";
import { useReducedMotion } from "@/lib/motion";
import { Reveal } from "./reveal";
import { SiteHeader } from "./site-header";
import { SplitHeadline } from "./split-headline";

/** Inner-page hero: a headline that rises in, with a large arch drawing itself behind it. */
export function PageHero({ eyebrow, title, aside, accent }: { eyebrow: string; title: string; aside: string; accent?: string }) {
  const reduce = useReducedMotion();
  return (
    <div className="relative overflow-hidden bg-night px-5 pt-5 pb-20 text-white md:px-8 md:pb-28">
      <svg
        viewBox="0 0 400 400"
        className="pointer-events-none absolute -right-16 -bottom-10 size-[260px] opacity-70 md:-right-10 md:-bottom-56 md:size-[720px] md:opacity-100"
        aria-hidden="true"
      >
        <motion.path
          d="M120 330V180a80 80 0 0 1 160 0v150"
          fill="none"
          stroke="#2e3035"
          strokeWidth="44"
          strokeLinecap="round"
          initial={reduce ? false : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.6, delay: 0.2, ease: [0.65, 0, 0.35, 1] }}
        />
        <motion.circle
          cx="200"
          cy="290"
          r="26"
          fill="#ff5a36"
          initial={reduce ? false : { scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 1.4, type: "spring", stiffness: 260, damping: 12 }}
          style={{ transformOrigin: "200px 290px" }}
        />
      </svg>
      <SiteHeader />
      <div className="relative mx-auto mt-16 flex max-w-[1240px] flex-col gap-7 md:mt-24">
        <span className="font-mono text-sm text-muted">{eyebrow}</span>
        <SplitHeadline
          text={title}
          accent={accent}
          delay={0.1}
          className="max-w-[14em] text-[44px] leading-[0.98] font-medium tracking-[-0.04em] md:text-[84px]"
        />
        <Reveal delay={0.5}>
          <p className="m-0 max-w-[30em] text-lg leading-[1.55] text-mist">{aside}</p>
        </Reveal>
      </div>
    </div>
  );
}
