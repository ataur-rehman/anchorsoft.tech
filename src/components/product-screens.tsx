"use client";

import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/** Draws a 1280×800 screen and scales it to fit its box. */
function Scaled({ children, bg = "#fff" }: { children: React.ReactNode; bg?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [k, setK] = useState(0.5);
  useEffect(() => {
    const el = ref.current!;
    const ro = new ResizeObserver(() => setK(el.clientWidth / 1280));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return (
    <div ref={ref} className="relative size-full overflow-hidden" style={{ background: bg }}>
      <div className="absolute top-0 left-0 h-[800px] w-[1280px] origin-top-left" style={{ transform: `scale(${k})` }}>
        {children}
      </div>
    </div>
  );
}

/* ------------------------------------------------------- LedgerLens (midnight + emerald) */

const M = { bg: "#f5f6f2", panel: "#ffffff", line: "#e2e6df", text: "#0b1220", mute: "#64748b", em: "#059669", emSoft: "#d1fae5" };
const SIDE = { bg: "#0b1220", line: "#1e2a44", mute: "#8a97ad", on: "#10b981", onBg: "#0f2e27" };

function LedgerShell({ active, children }: { active: string; children: React.ReactNode }) {
  return (
    <div className="flex size-full font-sans" style={{ background: M.bg, color: M.text }}>
      <aside className="flex w-[220px] flex-col gap-1 border-r p-5 text-[#e6edf7]" style={{ borderColor: SIDE.line, background: SIDE.bg }}>
        <div className="mb-6 flex items-center gap-2 text-[17px] font-semibold">
          <span className="grid size-7 place-items-center rounded-lg text-[13px] text-[#0b1220]" style={{ background: SIDE.on }}>L</span>
          LedgerLens
        </div>
        {["Overview", "Documents", "Review queue", "Ask AI", "Reports", "Audit log"].map((n) => (
          <span key={n} className="rounded-lg px-3 py-2 text-[14px]" style={n === active ? { background: SIDE.onBg, color: SIDE.on } : { color: SIDE.mute }}>
            {n}
          </span>
        ))}
        <span className="mt-auto rounded-lg px-3 py-2 text-[13px]" style={{ background: "#111a2e", color: SIDE.mute }}>
          Northwind Accounting
        </span>
      </aside>
      <main className="flex flex-1 flex-col gap-5 p-7">{children}</main>
    </div>
  );
}

function Pill({ t, tone }: { t: string; tone: "ok" | "warn" | "run" }) {
  const c = tone === "ok" ? ["#d1fae5", "#047857"] : tone === "warn" ? ["#fef3c7", "#92400e"] : ["#dbeafe", "#1d4ed8"];
  return <span className="rounded-full px-2.5 py-1 text-[12px] font-medium" style={{ background: c[0], color: c[1] }}>{t}</span>;
}

export function LedgerReview() {
  const fields = [
    ["Vendor", "Northstar Supplies", 99],
    ["Invoice no.", "024", 98],
    ["Date", "12 Dec 2026", 97],
    ["Subtotal", "$1,200.00", 96],
    ["Tax", "$96.00", 71],
    ["Total", "$1,296.00", 98],
  ] as const;
  return (
    <Scaled bg={M.bg}>
      <LedgerShell active="Review queue">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-[13px]" style={{ color: M.mute }}>Review queue / Invoice 024</div>
            <div className="text-[26px] font-semibold tracking-tight">Check and approve</div>
          </div>
          <div className="flex gap-2">
            <span className="rounded-lg border px-4 py-2 text-[14px]" style={{ borderColor: M.line }}>Edit</span>
            <span className="rounded-lg px-4 py-2 text-[14px] font-semibold text-white" style={{ background: M.em }}>Approve record</span>
          </div>
        </div>
        <div className="grid flex-1 grid-cols-[1.1fr_1fr] gap-5">
          <div className="relative rounded-xl bg-white p-8 text-[#0b1220] shadow-sm ring-1 ring-[#e2e6df]">
            <div className="flex justify-between text-[22px] font-bold"><span>INVOICE</span><span className="text-[15px] font-normal text-[#64748b]">#024</span></div>
            <div className="mt-1 text-[14px] text-[#64748b]">Northstar Supplies · 12 Dec 2026</div>
            <div className="mt-8 space-y-3 text-[14px]">
              {[["Office chairs × 4", "$720"], ["Desk lamps × 6", "$270"], ["Cable trays × 10", "$150"], ["Delivery", "$60"]].map(([a, b]) => (
                <div key={a} className="flex justify-between border-b border-[#eef2f7] pb-2"><span>{a}</span><span>{b}</span></div>
              ))}
            </div>
            <div className="absolute right-8 bottom-8 left-8 space-y-2 text-[15px]">
              <div className="flex justify-between"><span>Subtotal</span><span>$1,200.00</span></div>
              <motion.div className="-mx-2 flex justify-between rounded-md px-2 py-1" animate={{ backgroundColor: ["rgba(251,191,36,0.15)", "rgba(251,191,36,0.4)", "rgba(251,191,36,0.15)"] }} transition={{ duration: 2, repeat: Infinity }}>
                <span>Tax (8%)</span><span>$96.00</span>
              </motion.div>
              <div className="flex justify-between rounded-md bg-[#d1fae5] px-2 py-1 font-bold"><span>Total</span><span>$1,296.00</span></div>
            </div>
          </div>
          <div className="flex flex-col gap-3 rounded-xl border p-5" style={{ borderColor: M.line, background: M.panel }}>
            <div className="flex items-center justify-between text-[15px] font-semibold">Extracted fields <Pill t="1 needs review" tone="warn" /></div>
            {fields.map(([k, v, c], n) => (
              <motion.div
                key={k}
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.15 + n * 0.08 }}
                className="flex items-center justify-between rounded-lg border px-4 py-3"
                style={{ borderColor: c < 80 ? "#f59e0b" : M.line, background: c < 80 ? "#fffbeb" : "transparent" }}
              >
                <span className="text-[13px]" style={{ color: M.mute }}>{k}</span>
                <span className="flex items-center gap-3 text-[15px]">
                  {v}
                  <span className="font-mono text-[12px]" style={{ color: c < 80 ? "#b45309" : M.em }}>{c}%</span>
                </span>
              </motion.div>
            ))}
            <div className="mt-auto rounded-lg p-3 text-[13px]" style={{ background: M.emSoft, color: "#065f46" }}>
              Low-confidence fields wait for a person. Every change is saved to the audit log.
            </div>
          </div>
        </div>
      </LedgerShell>
    </Scaled>
  );
}

export function LedgerAsk() {
  return (
    <Scaled bg={M.bg}>
      <LedgerShell active="Ask AI">
        <div className="text-[26px] font-semibold tracking-tight">Ask your documents</div>
        <div className="flex flex-1 flex-col gap-4">
          <div className="self-end rounded-2xl rounded-br-md px-5 py-3 text-[16px]" style={{ background: M.panel }}>
            How much did we pay Northstar Supplies in December?
          </div>
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="max-w-[720px] rounded-2xl rounded-bl-md border p-5 text-[16px] leading-relaxed" style={{ borderColor: M.line }}>
            You paid <b style={{ color: M.em }}>$1,296.00</b> to Northstar Supplies in December, on one invoice dated 12 Dec 2026.
            <div className="mt-4 flex gap-2">
              <span className="flex items-center gap-2 rounded-lg px-3 py-2 text-[13px]" style={{ background: M.emSoft, color: M.em }}>▤ Invoice 024 · page 1</span>
              <span className="flex items-center gap-2 rounded-lg px-3 py-2 text-[13px]" style={{ background: M.panel, color: M.mute }}>Approved by R. Shah</span>
            </div>
          </motion.div>
          <div className="self-end rounded-2xl rounded-br-md px-5 py-3 text-[16px]" style={{ background: M.panel }}>
            And the payment terms?
          </div>
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 }} className="max-w-[720px] rounded-2xl rounded-bl-md border p-5 text-[16px]" style={{ borderColor: M.line }}>
            I can&apos;t find payment terms in the approved documents, so I won&apos;t guess.
            <div className="mt-3 text-[13px]" style={{ color: M.mute }}>No source found · try uploading the supplier contract</div>
          </motion.div>
        </div>
        <div className="flex items-center gap-3 rounded-xl border px-5 py-4 text-[15px]" style={{ borderColor: M.line, color: M.mute }}>
          Ask about any approved document…
          <span className="ml-auto rounded-lg px-4 py-1.5 text-[14px] font-semibold text-white" style={{ background: M.em }}>Ask</span>
        </div>
      </LedgerShell>
    </Scaled>
  );
}

export function LedgerDocuments() {
  const rows = [
    ["Invoice 024 · Northstar Supplies", "PDF", "Needs review", "warn"],
    ["Receipt 311 · City Taxi", "Photo", "Approved", "ok"],
    ["Invoice 023 · Brightline Media", "PDF", "Processing", "run"],
    ["Invoice 022 · Atlas Office", "PDF", "Approved", "ok"],
    ["Receipt 310 · Café Rio", "Photo", "Approved", "ok"],
    ["Invoice 021 · Northstar Supplies", "PDF", "Approved", "ok"],
  ] as const;
  return (
    <Scaled bg={M.bg}>
      <LedgerShell active="Documents">
        <div className="flex items-center justify-between">
          <div className="text-[26px] font-semibold tracking-tight">Documents</div>
          <span className="rounded-lg px-4 py-2 text-[14px] font-semibold text-white" style={{ background: M.em }}>Upload</span>
        </div>
        <div className="grid grid-cols-4 gap-4">
          {[["This month", "184"], ["Auto-approved", "71%"], ["In review", "12"], ["Avg. time", "38 s"]].map(([k, v]) => (
            <div key={k} className="rounded-xl border p-4" style={{ borderColor: M.line, background: M.panel }}>
              <div className="text-[13px]" style={{ color: M.mute }}>{k}</div>
              <div className="mt-1 text-[28px] font-semibold">{v}</div>
            </div>
          ))}
        </div>
        <div className="flex-1 overflow-hidden rounded-xl border" style={{ borderColor: M.line }}>
          {rows.map(([n, t, st, tone], i) => (
            <motion.div key={n} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 + i * 0.07 }} className="flex items-center justify-between border-b px-5 py-4 text-[15px]" style={{ borderColor: M.line }}>
              <span>{n}</span>
              <span className="flex items-center gap-6">
                <span className="font-mono text-[13px]" style={{ color: M.mute }}>{t}</span>
                <Pill t={st} tone={tone} />
              </span>
            </motion.div>
          ))}
        </div>
        <div className="text-[12px]" style={{ color: M.mute }}>Sample data</div>
      </LedgerShell>
    </Scaled>
  );
}

/* ------------------------------------------------------------- MarketFlow */

const G = { green: "#1f7a4d", soft: "#e4efe8", ink: "#0f1a14" };

export function MarketStore() {
  const items = [
    ["Fresh milk 1L", "$1.80", "#f3efe6"],
    ["Brown bread", "$2.40", "#efe6d8"],
    ["Free-range eggs ×12", "$4.20", "#f6eedf"],
    ["Basmati rice 5kg", "$9.90", "#eef0e6"],
    ["Olive oil 1L", "$7.50", "#eaf0dc"],
    ["Greek yoghurt", "$2.90", "#f1f1ec"],
  ];
  return (
    <Scaled>
      <div className="flex size-full flex-col font-sans text-[#0f1a14]">
        <header className="flex items-center justify-between border-b border-[#e6e8e3] px-10 py-5">
          <span className="text-[20px] font-semibold">GreenCart</span>
          <span className="w-[420px] rounded-full bg-[#f2f4f0] px-5 py-2.5 text-[14px] text-[#6b7280]">Search groceries</span>
          <span className="flex items-center gap-2 rounded-full px-4 py-2 text-[14px] font-semibold text-white" style={{ background: G.green }}>
            Cart
            <motion.span key="c" initial={{ scale: 0.4 }} animate={{ scale: [1.4, 1] }} transition={{ delay: 0.8 }} className="grid size-5 place-items-center rounded-full bg-white text-[12px]" style={{ color: G.green }}>3</motion.span>
          </span>
        </header>
        <div className="flex flex-1 gap-8 p-10">
          <div className="grid flex-1 grid-cols-3 gap-5">
            {items.map(([n, p, c], i) => (
              <motion.div key={n} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }} className="flex flex-col gap-3 rounded-2xl border border-[#e6e8e3] p-4">
                <div className="h-[120px] rounded-xl" style={{ background: c }} />
                <div className="text-[15px] font-medium">{n}</div>
                <div className="flex items-center justify-between">
                  <span className="text-[16px] font-semibold">{p}</span>
                  <span className="rounded-full px-3 py-1 text-[13px] font-semibold" style={{ background: G.soft, color: G.green }}>{i === 5 ? "2 left" : "Add"}</span>
                </div>
              </motion.div>
            ))}
          </div>
          <aside className="flex w-[300px] flex-col gap-3 rounded-2xl bg-[#f6f7f4] p-6">
            <b className="text-[17px]">Your order</b>
            {["Fresh milk 1L", "Brown bread", "Free-range eggs ×12"].map((n) => (
              <div key={n} className="flex justify-between text-[14px]"><span>{n}</span><span className="text-[#6b7280]">×1</span></div>
            ))}
            <div className="mt-2 rounded-xl bg-white p-3 text-[13px] text-[#4b5563]">Stock held for 10 minutes while you check out.</div>
            <div className="mt-auto flex justify-between text-[16px] font-semibold"><span>Total</span><span>$8.40</span></div>
            <span className="rounded-full py-3 text-center text-[15px] font-semibold text-white" style={{ background: G.green }}>Checkout</span>
          </aside>
        </div>
      </div>
    </Scaled>
  );
}

export function MarketOps() {
  const cols: [string, string[]][] = [
    ["New", ["#1046", "#1047"]],
    ["Packing", ["#1044", "#1045"]],
    ["Out for delivery", ["#1042", "#1043"]],
    ["Delivered", ["#1039", "#1040", "#1041"]],
  ];
  return (
    <Scaled bg="#f7f8f6">
      <div className="flex size-full flex-col gap-6 p-10 font-sans text-[#0f1a14]">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-[13px] text-[#6b7280]">GreenCart · Operations</div>
            <div className="text-[26px] font-semibold tracking-tight">Today&apos;s orders</div>
          </div>
          <div className="flex gap-3">
            {[["Orders", "47"], ["On time", "96%"], ["Riders out", "6"]].map(([k, v]) => (
              <div key={k} className="rounded-xl bg-white px-5 py-3 ring-1 ring-[#e6e8e3]"><div className="text-[12px] text-[#6b7280]">{k}</div><div className="text-[20px] font-semibold">{v}</div></div>
            ))}
          </div>
        </div>
        <div className="grid flex-1 grid-cols-4 gap-4">
          {cols.map(([c, os], ci) => (
            <div key={c} className="flex flex-col gap-3 rounded-2xl bg-[#eef1ec] p-4">
              <div className="flex justify-between text-[14px] font-semibold">{c}<span className="text-[#6b7280]">{os.length}</span></div>
              {os.map((o, i) => (
                <motion.div key={o} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: ci * 0.1 + i * 0.05 }} className={cn("rounded-xl bg-white p-4 text-[14px] ring-1 ring-[#e6e8e3]", o === "#1042" && "ring-2 ring-[#1f7a4d]")}>
                  <div className="flex justify-between font-semibold"><span>Order {o}</span><span className="text-[#6b7280]">{3 + i} items</span></div>
                  <div className="mt-1 text-[13px] text-[#6b7280]">{ci === 2 ? `Rider: ${["Bilal", "Sana"][i]} · 8 min away` : ci === 3 ? "Delivered on time" : "Stock reserved"}</div>
                </motion.div>
              ))}
            </div>
          ))}
        </div>
        <div className="text-[12px] text-[#6b7280]">Sample data</div>
      </div>
    </Scaled>
  );
}

export function MarketRider() {
  return (
    <Scaled bg="#e9efe9">
      <div className="flex size-full items-center justify-center gap-16 font-sans">
        <div className="relative h-[680px] w-[340px] overflow-hidden rounded-[44px] border-[10px] border-[#111214] bg-white shadow-2xl">
          <div className="relative h-[60%] bg-[#e4efe8]">
            <svg viewBox="0 0 320 400" className="absolute inset-0 size-full">
              <path d="M0 120 H320 M0 260 H320 M90 0 V400 M230 0 V400" stroke="#fff" strokeWidth="14" />
              <motion.path d="M40 340 C 90 340, 90 260, 160 260 S 230 140, 270 80" fill="none" stroke="#1f7a4d" strokeWidth="6" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 2.4, repeat: Infinity, repeatDelay: 1 }} />
              <circle cx="40" cy="340" r="9" fill="#1f7a4d" />
              <circle cx="270" cy="80" r="11" fill="#ff5a36" />
            </svg>
          </div>
          <div className="flex flex-col gap-3 p-6 text-[#0f1a14]">
            <div className="text-[13px] text-[#6b7280]">Order #1042 · 3 items</div>
            <div className="text-[22px] font-semibold">Arriving in 8 min</div>
            <div className="flex gap-1.5">{[1, 1, 1, 0].map((on, i) => <span key={i} className="h-1.5 flex-1 rounded-full" style={{ background: on ? "#1f7a4d" : "#dcdcd6" }} />)}</div>
            <div className="mt-2 flex items-center gap-3 rounded-2xl bg-[#f3f5f1] p-3">
              <span className="grid size-10 place-items-center rounded-full bg-[#1f7a4d] text-[15px] font-semibold text-white">B</span>
              <div className="text-[14px]"><b>Bilal</b> · your rider<br /><span className="text-[#6b7280]">Honda CD 70 · LEB 4471</span></div>
            </div>
          </div>
        </div>
        <div className="flex max-w-[360px] flex-col gap-4 text-[#0f1a14]">
          <div className="text-[30px] leading-tight font-semibold tracking-tight">Live tracking for every order</div>
          <div className="text-[17px] leading-relaxed text-[#4b5563]">The rider app updates the route and arrival time, and the customer sees the same map.</div>
        </div>
      </div>
    </Scaled>
  );
}
