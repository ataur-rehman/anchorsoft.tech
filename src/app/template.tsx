"use client";

import { motion } from "motion/react";
import { useReducedMotion } from "@/lib/motion";
import { useEffect } from "react";

let navigated = false;

/**
 * Page transition. On the first load the page simply appears; on every
 * navigation after that a night curtain carrying the arch lifts away.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  const curtain = navigated && !reduce;
  useEffect(() => {
    navigated = true;
  }, []);

  return (
    <>
      {curtain && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[100] flex items-center justify-center bg-night"
          initial={{ y: "0%" }}
          animate={{ y: "-100%", borderBottomLeftRadius: "40vw", borderBottomRightRadius: "40vw" }}
          transition={{ duration: 0.7, delay: 0.25, ease: [0.76, 0, 0.24, 1] }}
        >
          <svg viewBox="0 0 64 64" className="size-16">
            <motion.path
              d="M21 42V26a11 11 0 0 1 22 0v16"
              fill="none"
              stroke="#f7f7f4"
              strokeWidth="5.5"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            />
            <motion.circle cx="32" cy="46" r="4.5" fill="#ff5a36" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.2, type: "spring", stiffness: 400, damping: 18 }} />
          </svg>
        </motion.div>
      )}
      <motion.div
        initial={curtain ? { y: 40, opacity: 0.6 } : false}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
    </>
  );
}
