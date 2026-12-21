"use client";

import { AnimatePresence, motion } from "motion/react";
import { Plus } from "lucide-react";
import { useState } from "react";

/** Questions that open one at a time. */
export function Faq({ items }: { items: [string, string][] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="border-t border-line">
      {items.map(([q, a], i) => {
        const on = open === i;
        return (
          <div key={q} className="border-b border-line">
            <button
              type="button"
              aria-expanded={on}
              onClick={() => setOpen(on ? null : i)}
              className="flex w-full cursor-pointer items-center justify-between gap-6 py-6 text-left text-xl font-semibold tracking-[-0.01em] md:text-2xl"
            >
              {q}
              <motion.span
                animate={{ rotate: on ? 45 : 0, backgroundColor: on ? "#ff5a36" : "#ecebe6" }}
                transition={{ duration: 0.25 }}
                className="grid size-10 flex-none place-items-center rounded-full"
              >
                <Plus size={18} aria-hidden="true" />
              </motion.span>
            </button>
            <AnimatePresence initial={false}>
              {on && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className="m-0 max-w-[40em] pb-6 text-base leading-[1.6] text-graphite">{a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
