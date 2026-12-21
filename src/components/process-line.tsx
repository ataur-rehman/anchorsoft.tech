"use client";

import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { useRef } from "react";
import { cn } from "@/lib/utils";

const defaultSteps = [
  { when: "Week 0", title: "Discovery call" },
  { when: "Week 1", title: "Clickable design" },
  { when: "Weeks 2+", title: "Demo every Friday" },
  { when: "Pre-launch", title: "Acceptance tests" },
  { when: "Handover", title: "You own it" },
];

/** Five steps on a line that draws itself as you scroll; each lights up when reached. */
export function ProcessLine({
  steps = defaultSteps,
  color = "#ff5a36",
  cols = "md:grid-cols-5",
  dark = false,
}: {
  steps?: { when: string; title: string }[];
  color?: string;
  cols?: string;
  dark?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 45%"] });
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  return (
    <div ref={ref} className="relative">
      {/* line: vertical on mobile, horizontal from md */}
      <div style={{ background: dark ? "#3a3b40" : "#e3e3de" }} className="absolute top-0 bottom-0 left-[11px] w-0.5 md:top-[11px] md:right-0 md:bottom-auto md:left-0 md:h-0.5 md:w-auto" />
      <motion.div
        className="absolute top-0 bottom-0 left-[11px] w-0.5 origin-top md:hidden"
        style={{ scaleY: p, background: color }}
      />
      <motion.div
        className="absolute top-[11px] right-0 left-0 hidden h-0.5 origin-left md:block"
        style={{ scaleX: p, background: color }}
      />
      <ol className={cn("relative m-0 grid list-none grid-cols-1 gap-8 p-0 md:gap-4", cols)}>
        {steps.map((s, i) => (
          <Step key={s.title} i={i} n={steps.length} p={p} color={color} {...s} dark={dark} last={i === steps.length - 1} />
        ))}
      </ol>
    </div>
  );
}

function Step({
  i,
  n,
  p,
  color,
  when,
  title,
  last,
  dark,
}: {
  i: number;
  n: number;
  color: string;
  p: ReturnType<typeof useSpring>;
  when: string;
  title: string;
  last: boolean;
  dark: boolean;
}) {
  const at = i / (n - 1);
  const on = useTransform(p, [Math.max(0, at - 0.08), at + 0.02], [0, 1]);
  const scale = useTransform(on, [0, 1], [0.6, 1]);
  const opacity = useTransform(on, [0, 1], [0.35, 1]);
  return (
    <li className="flex gap-4 pl-0 md:flex-col md:gap-5">
      <motion.span
        className="relative z-10 size-6 shrink-0 rounded-full border-[5px]"
        style={{ scale, background: last ? color : dark ? "#f7f7f4" : "#111214", borderColor: dark ? "#0f1012" : "#f7f7f4" }}
      />
      <motion.div style={{ opacity }} className="flex flex-col gap-1">
        <span className={cn("font-mono text-sm", dark ? "text-muted" : "text-graphite")}>{when}</span>
        <b className="text-xl leading-tight font-semibold tracking-[-0.01em] md:text-xl">{title}</b>
      </motion.div>
    </li>
  );
}
