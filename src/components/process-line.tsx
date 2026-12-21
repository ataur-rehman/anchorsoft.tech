"use client";

import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { useRef } from "react";
import { cn } from "@/lib/utils";

const steps = [
  { when: "Week 0", title: "Discovery call" },
  { when: "Week 1", title: "Clickable design" },
  { when: "Weeks 2+", title: "Demo every Friday" },
  { when: "Pre-launch", title: "Acceptance tests" },
  { when: "Handover", title: "You own it" },
];

/** Five steps on a line that draws itself as you scroll; each lights up when reached. */
export function ProcessLine() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 45%"] });
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  return (
    <div ref={ref} className="relative">
      {/* line: vertical on mobile, horizontal from md */}
      <div className="absolute top-0 bottom-0 left-[11px] w-0.5 bg-line md:top-[11px] md:right-0 md:bottom-auto md:left-0 md:h-0.5 md:w-auto" />
      <motion.div
        className="absolute top-0 bottom-0 left-[11px] w-0.5 origin-top bg-coral md:hidden"
        style={{ scaleY: p }}
      />
      <motion.div
        className="absolute top-[11px] right-0 left-0 hidden h-0.5 origin-left bg-coral md:block"
        style={{ scaleX: p }}
      />
      <ol className="relative m-0 grid list-none grid-cols-1 gap-8 p-0 md:grid-cols-5 md:gap-4">
        {steps.map((s, i) => (
          <Step key={s.title} i={i} p={p} {...s} last={i === steps.length - 1} />
        ))}
      </ol>
    </div>
  );
}

function Step({
  i,
  p,
  when,
  title,
  last,
}: {
  i: number;
  p: ReturnType<typeof useSpring>;
  when: string;
  title: string;
  last: boolean;
}) {
  const at = i / 4;
  const on = useTransform(p, [Math.max(0, at - 0.08), at + 0.02], [0, 1]);
  const scale = useTransform(on, [0, 1], [0.6, 1]);
  const opacity = useTransform(on, [0, 1], [0.35, 1]);
  return (
    <li className="flex gap-4 pl-0 md:flex-col md:gap-5">
      <motion.span
        className={cn("relative z-10 size-6 shrink-0 rounded-full border-[5px] border-paper", last ? "bg-coral" : "bg-ink")}
        style={{ scale }}
      />
      <motion.div style={{ opacity }} className="flex flex-col gap-1">
        <span className="font-mono text-sm text-rust">{when}</span>
        <b className="text-xl leading-tight font-semibold tracking-[-0.01em] md:text-2xl">{title}</b>
      </motion.div>
    </li>
  );
}
