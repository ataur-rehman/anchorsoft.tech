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
                <div className="grid h-[120px] place-items-center rounded-xl" style={{ background: c }}>
                  <Grocery i={i} />
                </div>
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

/** Small flat drawings of each grocery, so the store tiles never look empty. */
function Grocery({ i }: { i: number }) {
  const common = { width: 96, height: 96, viewBox: "0 0 96 96", "aria-hidden": true } as const;
  switch (i) {
    case 0: // milk carton
      return (
        <svg {...common}>
          <path d="M30 34 L40 18 H56 L66 34 V84 H30 Z" fill="#ffffff" stroke="#cfd8cf" strokeWidth="2" />
          <path d="M30 34 H66" stroke="#cfd8cf" strokeWidth="2" />
          <rect x="34" y="46" width="28" height="22" rx="4" fill="#5aa9e6" />
          <path d="M38 62 q5 -8 10 0 t10 0" fill="none" stroke="#fff" strokeWidth="2" />
          <rect x="44" y="12" width="8" height="7" rx="1.5" fill="#1f7a4d" />
        </svg>
      );
    case 1: // bread loaf
      return (
        <svg {...common}>
          <path d="M18 54 q0 -22 30 -22 q30 0 30 22 v20 a6 6 0 0 1 -6 6 H24 a6 6 0 0 1 -6 -6 Z" fill="#c98a4b" />
          <path d="M22 52 q2 -16 26 -16 q24 0 26 16" fill="none" stroke="#a96a2f" strokeWidth="3" />
          <path d="M34 44 l6 8 M46 42 l6 8 M58 44 l6 8" stroke="#e8b27a" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 2: // eggs
      return (
        <svg {...common}>
          <rect x="14" y="56" width="68" height="22" rx="6" fill="#d9c7a7" />
          {[26, 42, 58, 72].map((x) => (
            <ellipse key={x} cx={x - 2} cy="52" rx="9" ry="12" fill="#f7ecdc" stroke="#e3d2b6" strokeWidth="1.5" />
          ))}
        </svg>
      );
    case 3: // rice sack
      return (
        <svg {...common}>
          <path d="M28 26 q20 -8 40 0 l6 50 a6 6 0 0 1 -6 6 H28 a6 6 0 0 1 -6 -6 Z" fill="#f2e7c9" stroke="#d8c79b" strokeWidth="2" />
          <path d="M30 26 q18 8 36 0" fill="none" stroke="#b9a674" strokeWidth="2" />
          <rect x="32" y="46" width="32" height="18" rx="3" fill="#1f7a4d" />
          <text x="48" y="59" textAnchor="middle" fontSize="10" fontWeight="700" fill="#fff">5kg</text>
        </svg>
      );
    case 4: // olive oil bottle
      return (
        <svg {...common}>
          <rect x="42" y="10" width="12" height="10" rx="2" fill="#3c5a2a" />
          <path d="M40 20 H56 V32 q10 6 10 18 V80 a4 4 0 0 1 -4 4 H34 a4 4 0 0 1 -4 -4 V50 q0 -12 10 -18 Z" fill="#9db94a" />
          <rect x="34" y="52" width="28" height="20" rx="3" fill="#f7f3e3" />
          <circle cx="48" cy="62" r="5" fill="#5e7d2c" />
        </svg>
      );
    default: // yoghurt pot
      return (
        <svg {...common}>
          <path d="M24 36 H72 L66 80 a4 4 0 0 1 -4 4 H34 a4 4 0 0 1 -4 -4 Z" fill="#ffffff" stroke="#d6dbe3" strokeWidth="2" />
          <rect x="20" y="28" width="56" height="10" rx="3" fill="#7aa7d9" />
          <path d="M32 56 H64" stroke="#7aa7d9" strokeWidth="3" />
          <text x="48" y="70" textAnchor="middle" fontSize="9" fontWeight="700" fill="#4a6fa0">GREEK</text>
        </svg>
      );
  }
}
