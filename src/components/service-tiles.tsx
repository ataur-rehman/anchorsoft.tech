"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { useReducedMotion } from "@/lib/motion";
import { NotchArrow } from "./notch-action";
import { SiteLink } from "./site-link";

const services = [
  { title: "AI that answers your leads", proof: "Relay", bg: "#4f46e5", fg: "#ffffff", a: "#a5a1ff", b: "#1e1a7a" },
  { title: "AI that reads your documents", proof: "LedgerLens", bg: "#0e5a43", fg: "#ffffff", a: "#34d399", b: "#03140e" },
  { title: "Dashboards for your team", proof: "Relay", bg: "#c2522d", fg: "#ffffff", a: "#ffc2a3", b: "#4a1406" },
  { title: "Online stores and delivery apps", proof: "MarketFlow", bg: "#6b7a2a", fg: "#ffffff", a: "#e6f08a", b: "#20260a" },
];

/**
 * Four flat colour cards. Each has a slowly turning disc of art in the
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
      className="-mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:px-0 lg:grid-cols-4">
      {services.map(({ title, proof, bg, fg, a, b }, i) => (
        <motion.div
          key={title}
          className="w-[78%] shrink-0 snap-start md:w-auto"
          initial={reduce ? false : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
        >
          <SiteLink
            href={`/work/${proof.toLowerCase()}`}
            className="group relative flex aspect-[4/5] flex-col overflow-hidden rounded-[26px] p-5 no-underline md:p-6"
            style={{ background: bg, color: fg }}
          >
            <span className="relative z-[1] max-w-[11em] text-[24px] leading-[1.05] font-semibold tracking-[-0.025em] md:text-[26px]">{title}</span>
            <span className="absolute inset-x-0 top-[24%] bottom-[16%] grid place-items-center transition-transform duration-700 ease-out group-hover:scale-110">
              <span
                className="art-disc aspect-square h-full max-h-[78%] rounded-full"
                style={{ "--a": a, "--b": b, animationDelay: `${i * -3}s` } as React.CSSProperties}
              />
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
