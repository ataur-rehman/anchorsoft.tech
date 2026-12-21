"use client";

import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { ArrowDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { stories } from "@/lib/stories";
import { palettes } from "@/lib/palettes";
import { ArtCanvas } from "./art-canvas";
import { NotchArrow } from "./notch-action";
import { SiteLink } from "./site-link";
import { SplitHeadline } from "./split-headline";

const facts = [
  { big: "3", small: "products built and running" },
  { big: "4", small: "time zones covered every day" },
  { big: "1 day", small: "to reply, from an engineer" },
];

const tints: Record<string, { bg: string; fg: string; name: string }> = {
  relay: { bg: "#c9c6f6", fg: "#2b2596", name: "#4f46e5" },
  ledgerlens: { bg: "#bfeedd", fg: "#064e3b", name: "#047857" },
  marketflow: { bg: "#d7e8c4", fg: "#1a4d2e", name: "#1f7a4d" },
};

/** Our time now in Karachi, and whether we are at our desks. */
function LocalTime() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    const tick = () => setNow(new Date());
    tick();
    const id = setInterval(tick, 15000);
    return () => clearInterval(id);
  }, []);
  const parts = now
    ? new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Karachi", hour: "2-digit", minute: "2-digit", hour12: false, weekday: "short" }).formatToParts(now)
    : [];
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  const h = Number(get("hour"));
  const day = get("weekday");
  const open = now ? h >= 10 && h < 19 && day !== "Sat" && day !== "Sun" : true;
  return (
    <SiteLink
      href="/contact"
      className="group relative col-span-2 flex min-h-[180px] flex-col justify-between overflow-hidden rounded-[26px] bg-[#13372b] min-[520px]:col-span-1 p-5 text-white no-underline md:p-6 lg:col-span-1 lg:min-h-0"
    >
      <span className="flex items-center gap-2 font-mono text-xs text-white/70">
        <span className={`size-2 rounded-full ${open ? "animate-pulse bg-[#4ade80]" : "bg-[#fbbf24]"}`} />
        {open ? "At our desks now" : "Back at 10:00 Karachi time"}
      </span>
      <span className="font-mono text-[52px] leading-none font-medium tracking-[-0.04em] tabular-nums md:text-[60px]">
        {now ? `${get("hour")}:${get("minute")}` : "\u00a0"}
      </span>
      <span className="max-w-[13em] pr-14 text-[15px] text-white/75">Karachi time. We reply within one working day.</span>
      <NotchArrow />
    </SiteLink>
  );
}

function useTicker(n: number, ms: number) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((v) => (v + 1) % n), ms);
    return () => clearInterval(id);
  }, [n, ms]);
  return [i, setI] as const;
}

/**
 * Home hero: one big frame of moving art with the headline cut into its
 * bottom-left corner, and three colour tiles beside it.
 */
export function HomeHero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const [f, setF] = useTicker(facts.length, 3200);
  const [p, setP] = useTicker(stories.length, 3800);
  const story = stories[p];
  const tint = tints[story.slug];

  return (
    <section className="px-[var(--gut)] pt-[72px] md:pt-[var(--gut)]">
      <div className="grid grid-cols-1 gap-2.5 md:gap-3 lg:h-[calc(100svh-var(--gut)*2)] lg:min-h-[640px] lg:grid-cols-[1fr_minmax(280px,22%)]">
        {/* The frame */}
        <div ref={ref} className="relative h-[78svh] min-h-[520px] lg:h-auto lg:min-h-0">
          <div className="absolute inset-0 overflow-hidden rounded-[28px] md:rounded-[36px]">
            <motion.div className="absolute inset-0" style={{ scale }}>
              <ArtCanvas palette={palettes.home} seed={2} />
            </motion.div>
          </div>
          <div className="notch notch-bl w-[min(82%,760px)] pt-6 pr-5 md:pt-9 md:pr-12">
            <SplitHeadline
              text="We build AI software that does real work."
              delay={0.2}
              className="text-[36px] leading-[1.0] font-medium tracking-[-0.045em] text-ink sm:text-[52px] lg:text-[clamp(52px,5vw,84px)]"
            />
            <div className="mt-6 flex items-center gap-4 md:mt-8">
              <SiteLink href="#work" aria-label="See the work" className="group grid size-12 shrink-0 place-items-center rounded-full border border-ink text-ink no-underline transition-colors hover:bg-ink hover:text-white md:size-14">
                <ArrowDown size={20} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-y-0.5" />
              </SiteLink>
              <span className="max-w-[22em] text-[15px] leading-snug text-graphite md:text-base">
                Sales assistants, document readers and online stores. See the three we built.
              </span>
            </div>
          </div>
        </div>

        {/* Tiles */}
        <div className="grid grid-cols-2 gap-2.5 min-[520px]:grid-cols-3 md:gap-3 lg:grid-cols-1 lg:grid-rows-[auto_1fr_1fr]">
          <button
            type="button"
            onClick={() => setF((f + 1) % facts.length)}
            className="relative mx-auto grid aspect-square w-full max-w-[340px] place-items-center rounded-full bg-[#f6c7ae] text-ink lg:mt-[64px] lg:w-[min(100%,calc((100svh-200px)/3))]"
            aria-label="Next fact"
          >
            <AnimatePresence mode="wait">
              <motion.span
                key={f}
                className="flex flex-col items-center gap-1.5 px-6 pb-5 text-center"
                initial={{ y: 18, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -18, opacity: 0 }}
                transition={{ duration: 0.35 }}
              >
                <span className={`leading-none font-semibold whitespace-nowrap tracking-[-0.04em] ${facts[f].big.length > 2 ? "text-[34px] md:text-[48px]" : "text-[44px] md:text-[64px]"}`}>{facts[f].big}</span>
                <span className="max-w-[10em] text-[13px] leading-tight md:text-[15px]">{facts[f].small}</span>
              </motion.span>
            </AnimatePresence>
            <span className="absolute bottom-[10%] flex gap-1.5">
              {facts.map((_, i) => (
                <span key={i} className={`size-1.5 rounded-full transition-colors ${i === f ? "bg-ink" : "bg-ink/25"}`} />
              ))}
            </span>
          </button>

          <SiteLink
            href={`/work/${story.slug}`}
            className="group relative flex min-h-[220px] flex-col justify-between overflow-hidden rounded-[26px] p-5 no-underline transition-colors duration-500 md:p-6 lg:min-h-0"
            style={{ background: tint.bg, color: tint.fg }}
          >
            <AnimatePresence mode="wait">
              <motion.span key={story.slug} className="flex flex-col gap-1.5" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.3 }}>
                <span className="text-[22px] leading-tight font-semibold tracking-[-0.02em] md:text-[24px]" style={{ color: tint.name }}>
                  {story.name}
                </span>
                <span className="text-[16px] leading-snug font-medium md:text-[18px]">{story.what}</span>
              </motion.span>
            </AnimatePresence>
            <span className="flex gap-1.5 pb-1">
              {stories.map((s, i) => (
                <span
                  key={s.slug}
                  role="presentation"
                  onClick={(e) => {
                    e.preventDefault();
                    setP(i);
                  }}
                  className="h-1.5 w-7 rounded-full transition-colors"
                  style={{ background: i === p ? tint.fg : `${tint.fg}33` }}
                />
              ))}
            </span>
            <NotchArrow />
          </SiteLink>

          <LocalTime />
        </div>
      </div>
    </section>
  );
}
