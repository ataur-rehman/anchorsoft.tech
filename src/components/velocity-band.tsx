"use client";

import { motion, useAnimationFrame, useMotionValue, useScroll, useSpring, useTransform, useVelocity, wrap } from "motion/react";
import { useRef } from "react";

/**
 * Giant words that drift sideways on their own and speed up, or reverse,
 * with your scroll.
 */
export function VelocityBand({ words, direction = 1, outline = false }: { words: string[]; direction?: 1 | -1; outline?: boolean }) {
  const base = useMotionValue(0);
  const { scrollY } = useScroll();
  const vel = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  const factor = useTransform(vel, [-2000, 0, 2000], [-4, 0, 4], { clamp: false });
  const dir = useRef(direction);
  const x = useTransform(base, (v) => `${wrap(-50, 0, v)}%`);

  useAnimationFrame((_, delta) => {
    let move = dir.current * 1.6 * (delta / 1000);
    const f = factor.get();
    if (f < 0) dir.current = -direction as 1 | -1;
    else if (f > 0) dir.current = direction;
    move += dir.current * move * Math.abs(f);
    base.set(base.get() + move);
  });

  const row = words.map((w) => (
    <span key={w} className="flex items-center gap-[0.35em] pr-[0.35em]">
      {w}
      <span className="inline-block size-[0.22em] rounded-full bg-coral" />
    </span>
  ));

  return (
    <div className="overflow-hidden py-2" aria-hidden="true">
      <motion.div
        style={{ x, WebkitTextStroke: outline ? "1.5px #111214" : undefined }}
        className={`flex w-max text-[40px] leading-[1.1] font-medium tracking-[-0.035em] whitespace-nowrap md:text-[72px] ${outline ? "text-transparent" : "text-ink"}`}
      >
        {row}
        {row}
      </motion.div>
    </div>
  );
}
