"use client";

import { AnimatePresence, LayoutGroup, motion, useInView } from "motion/react";
import { useReducedMotion } from "@/lib/motion";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/** Advances a step counter while the element is on screen. */
export function useLoop(steps: number, ms: number, start = 0) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-10% 0px" });
  const reduce = useReducedMotion();
  const [step, setStep] = useState(reduce ? steps - 1 : start);
  useEffect(() => {
    if (!inView || reduce) return;
    // the finished state holds twice as long, so it reads as the result
    const id = setTimeout(() => setStep((s) => (s + 1) % steps), step === steps - 1 ? ms * 2 : ms);
    return () => clearTimeout(id);
  }, [inView, reduce, steps, ms, step]);
  return { ref, step };
}

const ease = [0.22, 1, 0.36, 1] as const;

/* ------------------------------------------------------------------ Relay */

const relayCols = ["New", "Qualified", "Follow-up", "Booked"];

/** A lead travels the pipeline: arrives, gets scored, gets a reply, books. */
export function RelayLive({ dark = false, step: forced }: { dark?: boolean; step?: number }) {
  const { ref, step: own } = useLoop(5, 1700);
  const step = forced ?? own;
  const col = Math.min(step, 3);
  const score = step >= 1 ? 92 : null;
  return (
    <div ref={ref} className="flex h-full flex-col gap-3">
      <LayoutGroup>
        <div className="grid flex-1 grid-cols-2 gap-2 sm:grid-cols-4">
          {relayCols.map((c, i) => (
            <div key={c} className={cn("flex min-w-0 flex-col gap-1.5 rounded-xl p-1.5 sm:p-2", dark ? "bg-white/10" : "bg-sand")}>
              <span className={cn("truncate text-[11px] sm:text-xs md:text-sm", dark ? "text-white/70" : "text-graphite")}>{c}</span>
              {i === 0 && <Ghost dark={dark} />}
              {i === 1 && <Ghost dark={dark} />}
              {col === i && (
                <motion.div
                  layoutId="relay-lead"
                  transition={{ type: "spring", stiffness: 260, damping: 26 }}
                  className="min-w-0 rounded-lg bg-white p-1.5 text-[11px] text-ink sm:p-2 sm:text-xs md:text-sm shadow-[0_0_0_2px_#4f46e5,0_10px_20px_-10px_rgba(79,70,229,.7)]"
                >
                  <b className="block leading-tight font-semibold break-words">Cedar Realty</b>
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={step}
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-0.5 block font-mono text-[10px] leading-tight break-words text-relay sm:text-[11px] md:text-xs"
                    >
                      {step === 0 ? "new inquiry" : step === 1 ? `score ${score}` : step === 2 ? "reply approved" : "Tue 10:00"}
                    </motion.span>
                  </AnimatePresence>
                </motion.div>
              )}
            </div>
          ))}
        </div>
      </LayoutGroup>
      <div className={cn("flex items-center gap-2 rounded-lg px-3 py-2 text-xs md:text-sm", dark ? "bg-white/10 text-white" : "bg-white")}>
        <motion.span
          className="size-1.5 rounded-full bg-coral"
          animate={{ opacity: [1, 0.2, 1] }}
          transition={{ duration: 1.2, repeat: Infinity }}
        />
        <AnimatePresence mode="wait">
          <motion.span key={step} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
            {["Inquiry captured from the website form", "AI scored 92: budget stated, 30-day timeline", "Follow-up drafted, a person approved it", "Meeting booked in the test calendar", "Run logged. Every step can be retried"][step]}
          </motion.span>
        </AnimatePresence>
      </div>
    </div>
  );
}

function Ghost({ dark }: { dark: boolean }) {
  return (
    <div className={cn("rounded-lg p-2", dark ? "bg-white/10" : "bg-white/70")}>
      <span className={cn("block h-1.5 w-3/4 rounded", dark ? "bg-white/25" : "bg-stone")} />
      <span className={cn("mt-1.5 block h-1.5 w-1/2 rounded", dark ? "bg-white/15" : "bg-sand")} />
    </div>
  );
}

/* ------------------------------------------------------------- LedgerLens */

const fields = [
  { k: "vendor", v: "Northstar", top: "22%" },
  { k: "subtotal", v: "$1,200", top: "62%" },
  { k: "tax", v: "$96", top: "72%" },
  { k: "total", v: "$1,296", top: "82%" },
];

/** A scan line reads the invoice; each field lights up and lands, cited. */
export function LedgerLive({ step: forced }: { step?: number }) {
  const { ref, step: own } = useLoop(6, 1100);
  const step = forced ?? own;
  const found = Math.min(step, 4);
  return (
    <div ref={ref} className="grid h-full grid-cols-2 gap-2.5">
      <div className="relative overflow-hidden rounded-xl bg-white p-3 text-xs md:text-sm text-ledger">
        <div className="flex justify-between font-bold tracking-wide"><span>INVOICE</span><span className="font-normal text-graphite">#024</span></div>
        <div className="mt-1 text-graphite">Northstar Supplies</div>
        <div className="mt-3 space-y-1.5">
          <span className="block h-1.5 rounded bg-sand" />
          <span className="block h-1.5 w-4/5 rounded bg-sand" />
          <span className="block h-1.5 w-3/5 rounded bg-sand" />
        </div>
        <div className="mt-4 hidden grid-cols-[1fr_auto] gap-x-4 gap-y-2 text-graphite sm:grid">
          {["Office chairs × 4", "Desk lamps × 6", "Cable trays × 10", "Delivery"].map((t, i) => (
            <span key={t} className="contents">
              <span>{t}</span>
              <span className="text-right">{["$720", "$270", "$150", "$60"][i]}</span>
            </span>
          ))}
        </div>
        <div className="absolute inset-x-3 bottom-3 space-y-1">
          {["Subtotal $1,200", "Tax $96", "Total $1,296"].map((t, i) => (
            <div
              key={t}
              className={cn(
                "rounded px-1 transition-colors duration-300",
                found > i + 1 ? "bg-teal/15 font-semibold text-teal-ink" : "",
              )}
            >
              {t}
            </div>
          ))}
        </div>
        {step < 5 && (
          <motion.div
            className="pointer-events-none absolute inset-x-0 h-8 bg-gradient-to-b from-transparent to-teal/25"
            style={{ borderBottom: "2px solid #10b981" }}
            initial={{ top: "-15%" }}
            animate={{ top: "95%" }}
            transition={{ duration: 4.4, ease: "linear", repeat: Infinity, repeatDelay: 2.2 }}
          />
        )}
      </div>
      <div className="flex flex-col gap-1.5 rounded-xl bg-white/10 p-3 font-mono text-xs md:text-sm">
        <span className="text-white/80">extracted</span>
        {fields.map((f, i) => (
          <motion.div
            key={f.k}
            className="flex justify-between"
            initial={false}
            animate={{ opacity: found > i ? 1 : 0.6, x: found > i ? 0 : -4 }}
            transition={{ duration: 0.35, ease }}
          >
            <span className="text-white/85">{f.k}</span>
            <span className="text-teal-glow">{found > i ? f.v : "…"}</span>
          </motion.div>
        ))}
        <motion.div
          className="mt-auto rounded-md bg-white/10 px-2 py-1.5 text-[11px] md:text-xs text-white"
          animate={{ opacity: step >= 5 ? 1 : 0.3 }}
        >
          source: invoice 024, p.1
        </motion.div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------- MarketFlow */

const stages = ["placed", "packed", "en route", "delivered"];
const route = "M20 90 C 70 90, 70 30, 130 34 S 200 80, 250 40";

/** One order rides the route from store to doorstep while its status moves. */
export function MarketLive({ step: forced }: { step?: number }) {
  const { ref, step: own } = useLoop(4, 1500);
  const step = forced ?? own;
  const reduce = useReducedMotion();
  return (
    <div ref={ref} className="flex h-full flex-col gap-2.5 rounded-xl bg-white p-3 text-ink">
      <div className="flex justify-between text-xs md:text-sm">
        <b className="font-semibold">Order #1042</b>
        <AnimatePresence mode="wait">
          <motion.span key={step} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="font-semibold text-market">
            {["Stock reserved", "Packed", "Rider on the way", "Delivered"][step]}
          </motion.span>
        </AnimatePresence>
      </div>
      <div className="relative flex-1 overflow-hidden rounded-lg bg-[#eef4ef]">
        <svg viewBox="0 0 270 120" className="absolute inset-0 size-full" preserveAspectRatio="none" aria-hidden="true">
          <path d={route} fill="none" stroke="#cfe0d4" strokeWidth="6" strokeLinecap="round" />
          <motion.path
            d={route}
            fill="none"
            stroke="#1f7a4d"
            strokeWidth="6"
            strokeLinecap="round"
            initial={false}
            animate={{ pathLength: reduce ? 1 : [0.02, 0.05, 0.6, 1][step] }}
            transition={{ duration: 1.2, ease }}
          />
          <circle cx="20" cy="90" r="7" fill="#1f7a4d" />
          <circle cx="250" cy="40" r="7" fill="#ff5a36" />
        </svg>
      </div>
      <div className="flex gap-1">
        {stages.map((s, i) => (
          <div key={s} className="flex-1">
            <div className="h-1 overflow-hidden rounded-full bg-[#dcdcd6]">
              <motion.div className="h-full bg-market" initial={false} animate={{ width: step >= i ? "100%" : "0%" }} transition={{ duration: 0.5, ease }} />
            </div>
            <span className={cn("mt-1 block font-mono text-[11px] md:text-xs", step >= i ? "text-ink" : "text-graphite")}>{s}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function LiveVisual({ slug, dark, step }: { slug: string; dark?: boolean; step?: number }) {
  if (slug === "relay") return <RelayLive dark={dark} step={step} />;
  if (slug === "ledgerlens") return <LedgerLive step={step} />;
  return <MarketLive step={step} />;
}
