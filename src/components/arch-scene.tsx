"use client";

import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { useEffect } from "react";

/**
 * The hero's motion art, built from logo C. The tile settles, the arch draws
 * itself, the coral point drops in and anchors, then quiet ripples spread out
 * like water in a harbour. Layers drift slightly with the pointer.
 */
export function ArchScene() {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 18 });
  const sy = useSpring(my, { stiffness: 60, damping: 18 });
  const tileX = useTransform(sx, (v) => v * 10);
  const tileY = useTransform(sy, (v) => v * 10);
  const dotX = useTransform(sx, (v) => v * 22);
  const dotY = useTransform(sy, (v) => v * 22);
  const ringX = useTransform(sx, (v) => v * -8);
  const ringY = useTransform(sy, (v) => v * -8);

  useEffect(() => {
    if (reduce) return;
    const onMove = (e: PointerEvent) => {
      mx.set(e.clientX / window.innerWidth - 0.5);
      my.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduce, mx, my]);

  const ease = [0.22, 1, 0.36, 1] as const;

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[420px]" aria-hidden="true">
      <svg viewBox="0 0 400 400" className="absolute inset-0 size-full overflow-visible">
        {/* harbour ripples */}
        <motion.g style={{ x: ringX, y: ringY }}>
          {[0, 1, 2].map((i) => (
            <motion.circle
              key={i}
              cx="200"
              cy="268"
              r="40"
              fill="none"
              stroke="#ff5a36"
              strokeWidth="1.5"
              initial={{ scale: 0.4, opacity: 0 }}
              animate={reduce ? { opacity: 0 } : { scale: [0.4, 4.2], opacity: [0, 0.45, 0] }}
              transition={{ duration: 5, delay: 2.2 + i * 1.66, repeat: Infinity, ease: "easeOut" }}
              style={{ transformOrigin: "200px 268px" }}
            />
          ))}
        </motion.g>

        {/* tile */}
        <motion.g style={{ x: tileX, y: tileY }}>
          <motion.rect
            x="70"
            y="70"
            width="260"
            height="260"
            rx="74"
            fill="#f7f7f4"
            initial={reduce ? false : { scale: 0.82, opacity: 0, rotate: -8 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            transition={{ duration: 0.9, ease }}
            style={{ transformOrigin: "200px 200px" }}
          />
          <motion.path
            d="M138 248V164a62 62 0 0 1 124 0v84"
            fill="none"
            stroke="#0f1012"
            strokeWidth="30"
            strokeLinecap="round"
            initial={reduce ? false : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.1, delay: 0.45, ease: [0.65, 0, 0.35, 1] }}
          />
        </motion.g>

        {/* the coral point */}
        <motion.g style={{ x: dotX, y: dotY }}>
          <motion.circle
            cx="200"
            cy="268"
            r="24"
            fill="#ff5a36"
            initial={reduce ? false : { y: -260, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1.35, type: "spring", stiffness: 180, damping: 11 }}
          />
        </motion.g>
      </svg>

      {/* orbiting labels: what we build */}
      {!reduce && (
        <motion.div
          className="absolute inset-[-6%] hidden lg:block"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, rotate: 360 }}
          transition={{ opacity: { delay: 2, duration: 0.6 }, rotate: { duration: 60, repeat: Infinity, ease: "linear" } }}
        >
          {["AI agents", "Document AI", "CRMs", "Commerce"].map((t, i) => (
            <span
              key={t}
              className="absolute top-1/2 left-1/2 font-mono text-[12px] tracking-wide text-muted"
              style={{ transform: `rotate(${i * 90 + 20}deg) translateY(-215px) rotate(${-(i * 90 + 20)}deg) translate(-50%,-50%)` }}
            >
              <motion.span
                className="block whitespace-nowrap rounded-full border border-edge bg-night px-2.5 py-1"
                animate={{ rotate: -360 }}
                transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
              >
                {t}
              </motion.span>
            </span>
          ))}
        </motion.div>
      )}
    </div>
  );
}
