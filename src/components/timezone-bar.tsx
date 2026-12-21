"use client";

import { useSyncExternalStore } from "react";
import { site } from "@/lib/site";

type Seg = [number, number];

const YOUR_DAY: Seg = [9, 18];

/** Our window in the visitor's local hours, split if it crosses midnight. */
function ourSegments(offset: number): Seg[] {
  const { start, end } = site.pktWindow;
  const len = (end - start + 24) % 24;
  const s = (((start - site.pktOffset + offset) % 24) + 24) % 24;
  const e = s + len;
  return e <= 24 ? [[s, e]] : [[s, 24], [0, e - 24]];
}

function overlap(a: Seg, b: Seg): Seg | null {
  const s = Math.max(a[0], b[0]);
  const e = Math.min(a[1], b[1]);
  return e > s ? [s, e] : null;
}

const fmt = (h: number) => {
  const hh = Math.floor(h);
  const mm = Math.round((h - hh) * 60);
  return `${String(hh % 24).padStart(2, "0")}:${String(mm).padStart(2, "0")}`;
};

const SERVER_ZONE = "0|London";
const noSubscribe = () => () => {};

/** The visitor's UTC offset and city, as a stable string snapshot. */
function readZone() {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const city = tz?.split("/").pop()?.replace(/_/g, " ") || "your city";
    return `${-new Date().getTimezoneOffset() / 60}|${city}`;
  } catch {
    return SERVER_ZONE;
  }
}

function parseZone(v: string) {
  const [offset, city] = v.split("|");
  return { offset: Number(offset), city };
}

/**
 * "Your day vs our day", drawn in the visitor's own time zone. The static
 * HTML shows London; the browser swaps in the visitor's real zone.
 */
export function TimezoneBar() {
  const zone = parseZone(useSyncExternalStore(noSubscribe, readZone, () => SERVER_ZONE));

  const ours = ourSegments(zone.offset);
  const shared = ours.map((s) => overlap(s, YOUR_DAY)).filter(Boolean) as Seg[];
  const hours = shared.reduce((n, [s, e]) => n + (e - s), 0);
  const pct = (h: number) => `${(h / 24) * 100}%`;
  const label =
    hours > 0
      ? `${Math.round(hours)}h live overlap, ${fmt(shared[0][0])} to ${fmt(shared[shared.length - 1][1])} your time`
      : "No live overlap. Written updates daily and a scheduled weekly call.";

  return (
    <div className="flex flex-col gap-3.5 rounded-3xl border border-line bg-white p-6">
      <div className="flex flex-wrap justify-between gap-3 text-[15px]">
        <b className="font-semibold">Your day vs our day</b>
        <span className="text-graphite">
          Shown in your time zone ({zone.city}), with our day in Pakistan
        </span>
      </div>
      <div
        className="relative h-11 overflow-hidden rounded-xl bg-sand"
        role="img"
        aria-label={`Your working day 09:00 to 18:00 compared with our hours. ${label}`}
      >
        {ours.map(([s, e]) => (
          <span key={s} className="absolute inset-y-0 bg-stone" style={{ left: pct(s), width: pct(e - s) }} />
        ))}
        <span
          className="absolute inset-y-0 bg-ink/85"
          style={{ left: pct(YOUR_DAY[0]), width: pct(YOUR_DAY[1] - YOUR_DAY[0]) }}
        />
        {shared.map(([s, e]) => (
          <span
            key={s}
            className="absolute inset-y-0 bg-coral transition-all duration-300"
            style={{ left: pct(s), width: pct(e - s) }}
          />
        ))}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex gap-4 text-[13px] text-graphite">
          <span className="flex items-center gap-1.5"><i className="size-2.5 rounded-sm bg-ink/85" />Your day</span>
          <span className="flex items-center gap-1.5"><i className="size-2.5 rounded-sm bg-stone" />Our day</span>
          <span className="flex items-center gap-1.5"><i className="size-2.5 rounded-sm bg-coral" />Live overlap</span>
        </div>
        <span className="text-sm font-semibold">{label}</span>
      </div>
      <div className="flex justify-between font-mono text-[13px] text-graphite">
        <span>00:00</span><span>06:00</span><span>12:00</span><span>18:00</span><span>24:00</span>
      </div>
    </div>
  );
}
