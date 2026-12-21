"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { ArrowDown, ArrowRight, ChevronLeft } from "lucide-react";
import { useRef } from "react";
import { cn } from "@/lib/utils";
import type { Palette } from "@/lib/palettes";
import { ArtCanvas } from "./art-canvas";
import { SiteLink } from "./site-link";
import { SplitHeadline } from "./split-headline";

export type HeroAction = { label: string; href: string; down?: boolean; bg: string; fg: string };

/**
 * Inner-page hero: one big rounded frame of moving art, a breadcrumb inside
 * it, one giant word in a tint of the art, and the page's actions in a
 * page-coloured notch cut out of the bottom-left corner.
 */
export function FrameHero({
  crumbs,
  word,
  palette,
  tint,
  seed = 1,
  actions,
  line,
}: {
  crumbs: { label: string; href?: string }[];
  word: string;
  palette: Palette;
  tint: string;
  seed?: number;
  actions: HeroAction[];
  line?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const wordY = useTransform(scrollYProgress, [0, 1], [0, 120]);

  return (
    <section className="px-[var(--gut)] pt-[76px] md:pt-[104px]">
      <div ref={ref} className="relative h-[calc(100svh-150px)] min-h-[480px] md:h-[calc(100svh-128px)] md:max-h-[860px] md:min-h-[560px]">
        <div className="absolute inset-0 overflow-hidden rounded-[28px] md:rounded-[36px]">
          <motion.div className="absolute inset-0" style={{ scale }}>
            <ArtCanvas palette={palette} seed={seed} />
          </motion.div>
          <div className="absolute inset-0" style={{ background: "radial-gradient(60% 46% at 50% 50%, rgba(0,0,0,0.5), transparent 78%), linear-gradient(180deg, rgba(0,0,0,0.28), transparent 22%)" }} aria-hidden="true" />
        </div>

        <nav aria-label="Breadcrumb" className="absolute top-4 left-4 z-[1] flex items-center gap-1 rounded-full bg-black/30 py-1.5 pr-4 pl-2.5 text-[16px] text-white backdrop-blur-md md:top-6 md:left-7 md:text-lg">
          <ChevronLeft size={18} aria-hidden="true" className="opacity-70" />
          {crumbs.map((c, i) => (
            <span key={c.label} className="flex items-center gap-2">
              {i > 0 && <span className="opacity-60">/</span>}
              {c.href ? (
                <SiteLink href={c.href} className="inline-block py-1.5 text-white no-underline hover:underline">
                  {c.label}
                </SiteLink>
              ) : (
                <span aria-current="page">{c.label}</span>
              )}
            </span>
          ))}
        </nav>

        <motion.div className="absolute inset-0 grid place-items-center overflow-hidden px-6 pb-24 md:pb-16" style={{ y: wordY }}>
          <div className="flex flex-col items-center gap-5 text-center">
            <SplitHeadline
              text={word}
              delay={0.15}
              className="text-[clamp(60px,13vw,210px)] leading-[0.9] font-medium tracking-[-0.055em] [text-shadow:0_2px_40px_rgba(0,0,0,0.25)]"
              style={{ color: tint }}
            />
            {line && <p className="m-0 max-w-[24em] text-lg leading-snug font-medium text-white [text-shadow:0_1px_16px_rgba(0,0,0,0.45)] md:text-2xl">{line}</p>}
          </div>
        </motion.div>

        <div className="notch notch-bl flex w-[calc(100%-72px)] gap-2 pt-2.5 pr-2.5 md:w-auto md:gap-3 md:pt-3 md:pr-3">
          {actions.map((a, n) => {
            const Icon = a.down ? ArrowDown : ArrowRight;
            return (
              <SiteLink
                key={a.label}
                href={a.href}
                className={cn("group flex h-[64px] min-w-0 flex-1 items-center justify-between gap-2 rounded-[20px] pr-2.5 pl-4 text-[15px] no-underline transition-transform duration-300 hover:-translate-y-0.5 md:h-[88px] md:min-w-[250px] md:rounded-[22px] md:pr-4 md:pl-6 md:text-[18px]", n > 0 && "max-md:hidden")}
                style={{ background: a.bg, color: a.fg }}
              >
                <span className="truncate">{a.label}</span>
                <span
                  className={cn(
                    "grid size-10 shrink-0 place-items-center rounded-full border border-current transition-transform duration-300 md:size-12",
                    a.down ? "group-hover:translate-y-1" : "group-hover:-rotate-45",
                  )}
                >
                  <Icon size={18} aria-hidden="true" />
                </span>
              </SiteLink>
            );
          })}
        </div>
      </div>
    </section>
  );
}
