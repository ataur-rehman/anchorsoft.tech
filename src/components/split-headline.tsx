"use client";

import { motion } from "motion/react";
import { useReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";

const ease = [0.22, 1, 0.36, 1] as const;

/** Headline whose words rise into place from behind a mask, one after another. */
export function SplitHeadline({
  text,
  className,
  as = "h1",
  delay = 0,
  accent,
  style,
}: {
  text: string;
  className?: string;
  as?: "h1" | "h2";
  delay?: number;
  /** A word to set in coral */
  accent?: string;
  style?: React.CSSProperties;
}) {
  const reduce = useReducedMotion();
  const words = text.split(" ");
  const Tag = as === "h1" ? motion.h1 : motion.h2;
  return (
    <Tag
      className={cn("m-0", className)}
      aria-label={text}
      style={style}
      initial={reduce ? false : "hidden"}
      whileInView="shown"
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ staggerChildren: 0.045, delayChildren: delay }}
    >
      {words.map((w, i) => (
        <span key={i} aria-hidden="true" className="inline-block overflow-hidden pb-[0.08em] align-top">
          <motion.span
            className={cn("inline-block", accent && w.replace(/[.,]/g, "") === accent && "text-coral")}
            variants={{ hidden: { y: "110%" }, shown: { y: "0%", transition: { duration: 0.7, ease } } }}
          >
            {w}
            {i < words.length - 1 ? "\u00a0" : ""}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
