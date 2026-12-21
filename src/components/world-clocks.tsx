"use client";

import { motion } from "motion/react";
import { useReducedMotion } from "@/lib/motion";
import { useSyncExternalStore } from "react";
import { cn } from "@/lib/utils";

const cities = [
  { city: "Karachi", tz: "Asia/Karachi", note: "Our studio", us: true },
  { city: "Dubai", tz: "Asia/Dubai", note: "Overlap all day" },
  { city: "London", tz: "Europe/London", note: "Overlap afternoons" },
  { city: "New York", tz: "America/New_York", note: "Overlap mornings" },
];

function subscribe(cb: () => void) {
  const id = setInterval(cb, 15_000);
  return () => clearInterval(id);
}
const minute = () => Math.floor(Date.now() / 60_000);

/** Live clocks for our studio and the regions we work with. */
export function WorldClocks() {
  const now = useSyncExternalStore(subscribe, minute, () => 0);
  const reduce = useReducedMotion();
  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
      {cities.map((c, i) => {
        const d = new Date(now * 60_000);
        const time = now ? new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: c.tz }).format(d) : "--:--";
        const [h, m] = now ? time.split(":").map(Number) : [0, 0];
        return (
          <motion.div
            key={c.city}
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
            className={cn("flex flex-col gap-5 rounded-3xl p-5 md:p-6", c.us ? "bg-ink text-white" : "border border-line bg-white")}
          >
            <div className="flex items-center justify-between">
              <span className="font-semibold">{c.city}</span>
              <Dial h={h} m={m} dark={!!c.us} />
            </div>
            <span className="font-mono text-[40px] leading-none tracking-[-0.04em] md:text-5xl" suppressHydrationWarning>
              {time}
            </span>
            <span className={cn("text-sm", c.us ? "text-coral-soft" : "text-graphite")}>{c.note}</span>
          </motion.div>
        );
      })}
    </div>
  );
}

function Dial({ h, m, dark }: { h: number; m: number; dark: boolean }) {
  const hr = ((h % 12) + m / 60) * 30;
  const mn = m * 6;
  return (
    <svg viewBox="0 0 40 40" className="size-12" aria-hidden="true">
      <circle cx="20" cy="20" r="18" fill="none" stroke={dark ? "#3a3b40" : "#e3e3de"} strokeWidth="2" />
      <line x1="20" y1="20" x2="20" y2="10" stroke={dark ? "#fff" : "#111214"} strokeWidth="2.5" strokeLinecap="round" transform={`rotate(${hr} 20 20)`} />
      <line x1="20" y1="20" x2="20" y2="6" stroke="#ff5a36" strokeWidth="2" strokeLinecap="round" transform={`rotate(${mn} 20 20)`} />
      <g className="clock-sweep" style={{ transformOrigin: "20px 20px", transformBox: "view-box" }}>
        <line x1="20" y1="23" x2="20" y2="5" stroke={dark ? "#a6a8ae" : "#5b5d63"} strokeWidth="1" strokeLinecap="round" />
      </g>
      <circle cx="20" cy="20" r="2" fill="#ff5a36" />
    </svg>
  );
}
