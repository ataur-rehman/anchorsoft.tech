"use client";

import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import { ArrowLink } from "./notch-action";

const pills = [
  { text: "AI that explains its choices", bg: "#c9c6f6", fg: "#2b2596" },
  { text: "A person approves every send", bg: "#bfeedd", fg: "#064e3b" },
  { text: "Every step logged and retried", bg: "#f6c7ae", fg: "#7a2410" },
  { text: "Built in your working hours", bg: "#d7e8c4", fg: "#1a4d2e" },
];

/** What every build includes: four colour pills that stack up as you scroll. */
export function StackedPills() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "center 45%"] });
  return (
    <section ref={ref} className="flex flex-col items-center gap-8 px-5 py-14 md:py-28">
      <div className="flex flex-col items-center">
        {pills.map((p, i) => (
          <Pill key={p.text} p={scrollYProgress} i={i} {...p} />
        ))}
      </div>
      <ArrowLink href="/services">How we work</ArrowLink>
    </section>
  );
}

function Pill({ p, i, text, bg, fg }: { p: MotionValue<number>; i: number; text: string; bg: string; fg: string }) {
  const start = i * 0.18;
  const x = useTransform(p, [start, start + 0.35], [i % 2 ? 160 : -160, 0]);
  const opacity = useTransform(p, [start, start + 0.25], [0, 1]);
  const rotate = useTransform(p, [start, start + 0.35], [i % 2 ? 6 : -6, i % 2 ? 1.5 : -1.5]);
  return (
    <motion.span
      style={{ x, opacity, rotate, background: bg, color: fg, zIndex: 10 - i }}
      className="-mt-2 rounded-[20px] px-6 py-2.5 text-[22px] font-semibold tracking-[-0.02em] whitespace-nowrap first:mt-0 md:-mt-3 md:rounded-[24px] md:px-8 md:py-3 md:text-[40px]"
    >
      {text}
    </motion.span>
  );
}
