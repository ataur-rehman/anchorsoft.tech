"use client";

import { AnimatePresence, motion } from "motion/react";
import type { ReactNode } from "react";
import { useLoop } from "./live-visuals";

/**
 * One small, self-running piece of the product for each benefit on a case
 * study, so the benefit is shown rather than ticked.
 */

const ease = [0.22, 1, 0.36, 1] as const;
const card = "rounded-xl bg-white/10 ring-1 ring-white/15";

function Frame({ children, loopRef }: { children: ReactNode; loopRef: React.Ref<HTMLDivElement> }) {
  return (
    <div ref={loopRef} className="relative flex size-full flex-col justify-center gap-2 overflow-hidden p-5 text-[13px] text-white">
      {children}
    </div>
  );
}

function Chip({ children, tone = "light" }: { children: ReactNode; tone?: "light" | "ok" | "warn" }) {
  const cls =
    tone === "ok"
      ? "bg-[#10b981] text-[#04231a]"
      : tone === "warn"
        ? "bg-[#f59e0b] text-[#2a1a00]"
        : "bg-white text-ink";
  return <span className={`inline-flex shrink-0 items-center rounded-full px-2 py-0.5 font-mono text-[11px] font-medium ${cls}`}>{children}</span>;
}

/* ---------------------------------------------------------------- Relay */

function RelayReply() {
  const { ref, step } = useLoop(3, 1600, 2);
  return (
    <Frame loopRef={ref}>
      <div className={`${card} flex items-center justify-between gap-2 px-3 py-2`}>
        <span className="min-w-0 leading-tight">New inquiry · Cedar Realty</span>
        <Chip>11:42 pm</Chip>
      </div>
      <motion.div
        className="ml-6 rounded-xl bg-white px-3 py-2 text-ink"
        animate={{ opacity: step >= 1 ? 1 : 0, y: step >= 1 ? 0 : 10 }}
        transition={{ duration: 0.4, ease }}
      >
        Thanks for reaching out. Are you free for a call Tuesday?
      </motion.div>
      <motion.div className="ml-6 flex items-center gap-2" animate={{ opacity: step >= 2 ? 1 : 0 }} transition={{ duration: 0.3 }}>
        <Chip tone="ok">Drafted in 2 min</Chip>
        <span className="text-white/70">waiting for your OK</span>
      </motion.div>
    </Frame>
  );
}

const leads = [
  { name: "Cedar Realty", score: 92, why: "Budget confirmed" },
  { name: "Nova Dental", score: 64, why: "Asked for prices" },
  { name: "Halo Studio", score: 31, why: "Just browsing" },
];

function RelayScore() {
  const { ref, step } = useLoop(2, 2400, 1);
  const order = step === 0 ? [2, 0, 1] : [0, 1, 2];
  return (
    <Frame loopRef={ref}>
      {order.map((i) => {
        const l = leads[i];
        return (
          <motion.div key={l.name} layout transition={{ duration: 0.6, ease }} className={`${card} flex items-center gap-3 px-3 py-2`}>
            <span className="w-24 shrink-0 truncate">{l.name}</span>
            <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/15">
              <motion.span
                className="block h-full rounded-full bg-white"
                animate={{ width: step === 1 ? `${l.score}%` : "0%" }}
                transition={{ duration: 0.8, ease }}
              />
            </span>
            <motion.span className="w-28 shrink-0 text-right text-[11px] text-white/80" animate={{ opacity: step === 1 ? 1 : 0 }}>
              {l.why}
            </motion.span>
          </motion.div>
        );
      })}
    </Frame>
  );
}

const days = ["Mon", "Tue", "Wed", "Thu", "Fri"];

function RelayBook() {
  const { ref, step } = useLoop(3, 1500, 2);
  return (
    <Frame loopRef={ref}>
      <div className="grid grid-cols-5 gap-1.5">
        {days.map((d, i) => (
          <div key={d} className="flex flex-col gap-1.5">
            <span className="text-center font-mono text-[11px] text-white/70">{d}</span>
            {[0, 1, 2].map((r) => {
              const target = i === 1 && r === 1;
              return (
                <div key={r} className={`relative h-9 rounded-lg ${target && step >= 1 ? "bg-white/30" : "bg-white/10"} transition-colors`}>
                  {target && (
                    <motion.div
                      className="absolute inset-0 grid place-items-center rounded-lg bg-white text-[10px] font-semibold text-ink"
                      animate={{ opacity: step >= 2 ? 1 : 0, scale: step >= 2 ? 1 : 0.6, y: step >= 2 ? 0 : -16 }}
                      transition={{ type: "spring", stiffness: 320, damping: 20 }}
                    >
                      Intro call
                    </motion.div>
                  )}
                </div>
              );
            })}
          </div>
        ))}
      </div>
      <motion.div className="mt-1 flex justify-center" animate={{ opacity: step >= 2 ? 1 : 0 }}>
        <Chip tone="ok">Booked · Tue 10:00</Chip>
      </motion.div>
    </Frame>
  );
}

/* ----------------------------------------------------------- LedgerLens */

const fields = [
  ["Vendor", "Northwind Ltd"],
  ["Date", "12 Nov 2026"],
  ["Total", "$4,280.00"],
];

function LedgerExtract() {
  const { ref, step } = useLoop(5, 900, 4);
  return (
    <Frame loopRef={ref}>
      <div className="flex items-stretch gap-3">
        <div className="relative w-[38%] shrink-0 overflow-hidden rounded-lg bg-white p-2.5">
          {[70, 45, 85, 60, 90, 40].map((w, i) => (
            <span key={i} className="mb-1.5 block h-1.5 rounded-full bg-[#cbd5e1]" style={{ width: `${w}%` }} />
          ))}
          <motion.span
            className="absolute inset-x-0 h-6 bg-gradient-to-b from-transparent via-[#10b981]/40 to-transparent"
            animate={{ top: ["-20%", "100%"] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "linear" }}
          />
        </div>
        <div className="flex flex-1 flex-col justify-center gap-1.5">
          {fields.map(([k, v], i) => (
            <div key={k} className={`${card} flex items-center justify-between gap-2 px-2.5 py-1.5`}>
              <span className="text-white/60">{k}</span>
              <motion.span className="truncate font-medium" animate={{ opacity: step > i ? 1 : 0, x: step > i ? 0 : 8 }} transition={{ duration: 0.3 }}>
                {v}
              </motion.span>
            </div>
          ))}
        </div>
      </div>
    </Frame>
  );
}

function LedgerReview() {
  const { ref, step } = useLoop(3, 1600, 2);
  const done = step === 2;
  return (
    <Frame loopRef={ref}>
      <div className={`${card} flex flex-col gap-2 px-3 py-3`}>
        <div className="flex items-center justify-between">
          <span className="text-white/60">Tax amount</span>
          <AnimatePresence mode="wait">
            <motion.span key={done ? "ok" : "warn"} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}>
              {done ? <Chip tone="ok">Approved by reviewer</Chip> : <Chip tone="warn">72% sure · needs a person</Chip>}
            </motion.span>
          </AnimatePresence>
        </div>
        <div className="flex items-center gap-2 font-mono text-base">
          <span className={step >= 1 ? "text-white/40 line-through" : ""}>$842.00</span>
          <motion.span animate={{ opacity: step >= 1 ? 1 : 0, x: step >= 1 ? 0 : -6 }}>$428.00</motion.span>
        </div>
      </div>
      <div className="flex items-center gap-2 text-white/70">
        <span className="size-6 rounded-full bg-[#10b981]/80" />
        {step === 0 ? "Sent to the review queue" : step === 1 ? "Reviewer checks the page and fixes it" : "Saved with who changed what"}
      </div>
    </Frame>
  );
}

function LedgerCite() {
  const { ref, step } = useLoop(3, 1700, 2);
  return (
    <Frame loopRef={ref}>
      <div className="self-end rounded-xl bg-white/15 px-3 py-2">What did we pay Northwind in November?</div>
      <motion.div
        className="mr-6 flex flex-col gap-2 rounded-xl bg-white px-3 py-2 text-ink"
        animate={{ opacity: step >= 1 ? 1 : 0, y: step >= 1 ? 0 : 10 }}
        transition={{ duration: 0.4, ease }}
      >
        <span>$4,280.00 on invoice NW-1182.</span>
        <motion.span className="flex gap-1.5" animate={{ opacity: step >= 2 ? 1 : 0 }}>
          <span className="rounded-md bg-[#e3f3ec] px-1.5 py-0.5 font-mono text-[11px] text-[#047857]">NW-1182.pdf · page 2</span>
        </motion.span>
      </motion.div>
    </Frame>
  );
}

/* ----------------------------------------------------------- MarketFlow */

function MarketStock() {
  const { ref, step } = useLoop(3, 1500, 2);
  const left = step === 0 ? 3 : 2;
  return (
    <Frame loopRef={ref}>
      <div className={`${card} flex items-center gap-3 px-3 py-3`}>
        <span className="size-10 shrink-0 rounded-lg bg-[#f2d27a]" />
        <div className="flex flex-1 flex-col">
          <span className="font-medium">Mango box, 2 kg</span>
          <span className="text-white/60">In stock</span>
        </div>
        <AnimatePresence mode="popLayout">
          <motion.span key={left} className="font-mono text-2xl font-semibold" initial={{ y: -14, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 14, opacity: 0 }}>
            {left}
          </motion.span>
        </AnimatePresence>
      </div>
      <div className="flex items-center gap-2">
        <motion.span animate={{ opacity: step >= 1 ? 1 : 0, scale: step >= 1 ? 1 : 0.8 }}>
          <Chip>Order #2041 placed</Chip>
        </motion.span>
        <motion.span animate={{ opacity: step >= 2 ? 1 : 0, scale: step >= 2 ? 1 : 0.8 }}>
          <Chip tone="ok">1 held for this order</Chip>
        </motion.span>
      </div>
    </Frame>
  );
}

const stages = ["Shop", "Packing", "Rider"];

function MarketDispatch() {
  const { ref, step } = useLoop(3, 1300, 2);
  return (
    <Frame loopRef={ref}>
      <div className="grid grid-cols-3 gap-2">
        {stages.map((s, i) => (
          <div key={s} className={`${card} flex h-24 flex-col items-center gap-2 p-2`}>
            <span className="font-mono text-[11px] text-white/70">{s}</span>
            {step === i && (
              <motion.span layoutId="order" className="rounded-lg bg-white px-2 py-1 text-[11px] font-semibold text-ink" transition={{ type: "spring", stiffness: 260, damping: 24 }}>
                #2041
              </motion.span>
            )}
          </div>
        ))}
      </div>
      <span className="text-center text-white/70">{["Order arrives", "Packed and checked", "Rider accepts"][step]}</span>
    </Frame>
  );
}

function MarketTrack() {
  const { ref, step } = useLoop(4, 1200, 3);
  const eta = [8, 6, 4, 2][step];
  return (
    <Frame loopRef={ref}>
      <div className="relative h-16">
        <svg viewBox="0 0 300 60" className="absolute inset-0 size-full" preserveAspectRatio="none" aria-hidden="true">
          <path d="M10 45 C 80 5, 150 60, 290 15" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="3" strokeDasharray="6 6" />
        </svg>
        <motion.span
          className="absolute size-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_0_6px_rgba(255,255,255,0.2)]"
          animate={{ left: `${[6, 32, 62, 90][step]}%`, top: `${[72, 45, 62, 30][step]}%` }}
          transition={{ duration: 1, ease }}
        />
        <span className="absolute top-[18%] right-0 size-3 rounded-sm bg-[#f2d27a]" />
      </div>
      <div className={`${card} flex items-center justify-between px-3 py-2`}>
        <span>Your order is on the way</span>
        <Chip>{`${eta} min`}</Chip>
      </div>
    </Frame>
  );
}

const visuals: Record<string, (() => ReactNode)[]> = {
  relay: [RelayReply, RelayScore, RelayBook],
  ledgerlens: [LedgerExtract, LedgerReview, LedgerCite],
  marketflow: [MarketStock, MarketDispatch, MarketTrack],
};

export function OutcomeVisual({ slug, index }: { slug: string; index: number }) {
  const V = visuals[slug]?.[index];
  return V ? <V /> : null;
}
