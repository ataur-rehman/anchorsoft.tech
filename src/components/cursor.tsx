"use client";

import { motion, useMotionValue, useSpring } from "motion/react";
import { useEffect, useState } from "react";

/**
 * A coral cursor ring that trails the pointer, grows over anything clickable
 * and says what a click will do on cards that carry data-cursor. Mouse only.
 */
export function Cursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.4 });
  const [mode, setMode] = useState<"off" | "dot" | "link" | string>("off");

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x.set(e.clientX);
      y.set(e.clientY);
      const t = e.target as Element | null;
      const label = t?.closest?.("[data-cursor]")?.getAttribute("data-cursor");
      if (t?.closest?.("a,button,select,input,textarea,label")) setMode(label && !t.closest("button") ? label : "link");
      else setMode(label ?? "dot");
    };
    const leave = () => setMode("off");
    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, [x, y]);

  const text = mode !== "off" && mode !== "dot" && mode !== "link" ? mode : null;
  const size = text ? 96 : mode === "link" ? 56 : 14;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[90] hidden items-center justify-center rounded-full mix-blend-normal md:flex"
      style={{ x: sx, y: sy, translateX: "-50%", translateY: "-50%" }}
      animate={{
        width: size,
        height: size,
        opacity: mode === "off" ? 0 : 1,
        backgroundColor: text ? "#ff5a36" : mode === "link" ? "rgba(255,90,54,0.18)" : "#ff5a36",
        borderWidth: mode === "link" ? 1.5 : 0,
      }}
      transition={{ type: "spring", stiffness: 400, damping: 30 }}
    >
      {text && (
        <motion.span initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} className="text-[13px] font-semibold text-ink">
          {text}
        </motion.span>
      )}
    </motion.div>
  );
}
