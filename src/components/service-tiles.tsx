"use client";

import { motion } from "motion/react";
import { useReducedMotion } from "@/lib/motion";
import { Bot, FileSearch, LayoutDashboard, ShoppingBag } from "lucide-react";
import { SiteLink } from "./site-link";

const services = [
  { title: "AI that answers your leads", proof: "Relay", Icon: Bot, tint: "#4f46e5" },
  { title: "AI that reads your documents", proof: "LedgerLens", Icon: FileSearch, tint: "#10b981" },
  { title: "Dashboards for your team", proof: "Relay", Icon: LayoutDashboard, tint: "#4f46e5" },
  { title: "Online stores and delivery apps", proof: "MarketFlow", Icon: ShoppingBag, tint: "#1f7a4d" },
];

/** Four compact tiles. On hover the icon tile fills with its product colour. */
export function ServiceTiles() {
  const reduce = useReducedMotion();
  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
      {services.map(({ title, proof, Icon, tint }, i) => (
        <motion.div
          key={title}
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 0.5, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
        >
          <SiteLink
            href={`/work/${proof.toLowerCase()}`}
            className="spot group relative flex aspect-[4/5] flex-col justify-between overflow-hidden rounded-3xl bg-char p-5 text-white no-underline sm:aspect-square md:p-6 lg:aspect-[5/4]"
            style={{ "--tint": tint } as React.CSSProperties}
          >
            <span className="relative flex size-12 items-center justify-center rounded-2xl bg-white/8 transition-[background-color,transform] duration-300 group-hover:-rotate-6 group-hover:bg-[var(--tint)]">
              <Icon size={22} strokeWidth={1.75} />
            </span>
            <span className="relative flex flex-col gap-2">
              <span className="text-xl leading-tight font-semibold tracking-[-0.01em] md:text-2xl">{title}</span>
              <span className="text-sm text-muted">Example: {proof} →</span>
            </span>
          </SiteLink>
        </motion.div>
      ))}
    </div>
  );
}
