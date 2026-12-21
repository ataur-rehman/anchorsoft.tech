"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { useReducedMotion } from "@/lib/motion";
import { LineArt, type LineArtMode } from "./line-art";
import { NotchArrow } from "./notch-action";
import { SiteLink } from "./site-link";

const services: { title: string; proof: string; bg: string; fg: string; b: string; art: LineArtMode; hue: [number, number] }[] = [
  { title: "AI that answers your leads", proof: "Relay", bg: "#4f46e5", fg: "#ffffff", b: "#1e1a7a", art: "rings", hue: [248, 265] },
  { title: "AI that reads your documents", proof: "LedgerLens", bg: "#0e5a43", fg: "#ffffff", b: "#03140e", art: "streams", hue: [150, 170] },
  { title: "Dashboards for your team", proof: "Relay", bg: "#c2522d", fg: "#ffffff", b: "#4a1406", art: "gauges", hue: [12, 30] },
  { title: "Online stores and delivery apps", proof: "MarketFlow", bg: "#6b7a2a", fg: "#ffffff", b: "#20260a", art: "orbits", hue: [66, 80] },
];

/**
 * Four flat colour cards. Each has a panel of moving line art in the
 * middle and a notched arrow in its bottom-right corner.
 */
export function ServiceTiles() {
  const reduce = useReducedMotion();
  const [at, setAt] = useState(0);
  return (
    <div>
    <div
      onScroll={(e) => {
        const el = e.currentTarget;
        setAt(Math.round((el.scrollLeft / Math.max(1, el.scrollWidth - el.clientWidth)) * (services.length - 1)));
      }}
      className="-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 pt-1 pb-2 [scrollbar-width:none] md:mx-0 [&::-webkit-scrollbar]:hidden md:grid md:grid-cols-2 md:overflow-visible md:px-0 lg:grid-cols-4">
      {services.map(({ title, proof, bg, fg, b, art, hue }, i) => (
        <motion.div
          key={title}
          className="w-[78%] shrink-0 snap-start min-[520px]:w-[46%] md:w-auto"
          initial={reduce ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
        >
          <SiteLink
            href={`/work/${proof.toLowerCase()}`}
            className="group relative flex aspect-[4/5] flex-col overflow-hidden rounded-[26px] p-5 no-underline md:p-6"
            style={{ background: bg, color: fg }}
          >
            <span className="relative z-[1] max-w-[11em] text-[24px] leading-[1.05] font-semibold tracking-[-0.025em] md:text-[26px]">{title}</span>
            <span className="absolute inset-x-5 top-[30%] bottom-[22%] overflow-hidden rounded-[18px] md:inset-x-6" style={{ background: b }}>
              <span className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-105">
                <LineArt mode={art} hue={hue} bg={b} />
              </span>
            </span>
            <NotchArrow label={`See ${proof}`} bg="#f7f7f4" tone="light" />
          </SiteLink>
        </motion.div>
      ))}
    </div>
    <div className="mt-4 flex justify-center gap-1.5 md:hidden" aria-hidden="true">
      {services.map((sv, i) => (
        <span key={sv.title} className="h-1.5 rounded-full transition-all duration-300" style={{ width: i === at ? 28 : 14, background: i === at ? "#111214" : "#d9d8d2" }} />
      ))}
    </div>
    </div>
  );
}
