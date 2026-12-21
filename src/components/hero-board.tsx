"use client";

import gsap from "gsap";
import { useEffect, useRef } from "react";

const columns = [
  { name: "New", count: 12, cards: [["Studio North", "Website inquiry"], ["Harbor Dental", "Chat widget"]] },
  { name: "Qualified", count: 5, cards: [["Cedar Realty", ""], ["Atlas Co.", "Pricing question"]] },
  { name: "Follow-up", count: 3, cards: [["Pine Legal", "Draft awaiting approval"]] },
  { name: "Booked", count: 2, cards: [["Oak Advisory", "Tue 10:00"]] },
] as const;

/**
 * GSAP moment 1 of 2: a lead is qualified in front of you. Cedar Realty slides
 * from New into Qualified, its AI score counts up, and the reason appears.
 * The resting state is the full design, so nothing is hidden without script.
 */
export function HeroBoard() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const card = el.querySelector<HTMLElement>("[data-hot]");
    const score = el.querySelector<HTMLElement>("[data-score]");
    const why = el.querySelector<HTMLElement>("[data-why]");
    const firstCol = el.querySelector<HTMLElement>("[data-col='0']");
    if (!card || !score || !why || !firstCol) return;

    const ctx = gsap.context(() => {
      const shift = firstCol.getBoundingClientRect().width + 12;
      const n = { v: 0 };
      const tl = gsap.timeline({ delay: 0.5, defaults: { ease: "power3.out" } });
      tl.from(card, { x: -shift, y: 70, rotate: 0, duration: 0.9 })
        .to(n, {
          v: 92,
          duration: 0.7,
          ease: "power1.out",
          onUpdate: () => {
            score.textContent = `AI score ${Math.round(n.v)}`;
          },
        }, "-=0.2")
        .from(why, { opacity: 0, y: 8, duration: 0.3 }, "-=0.2");
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={root} className="flex flex-1 flex-col gap-[18px]">
      <div className="-mx-1 flex-1 overflow-x-auto px-1 pb-1">
        <div className="grid h-full min-w-[560px] grid-cols-4 gap-3">
          {columns.map((col, i) => (
            <div key={col.name} data-col={i} className="flex flex-col gap-2 rounded-2xl bg-sand p-3">
              <span className="text-sm text-graphite">
                {col.name} · {col.count}
              </span>
              {col.cards.map(([title, sub]) =>
                title === "Cedar Realty" ? (
                  <div
                    key={title}
                    data-hot
                    className="relative z-10 rotate-[-2deg] rounded-xl bg-white p-3 text-sm shadow-[0_0_0_2px_#4f46e5,0_16px_30px_-12px_rgba(79,70,229,.5)]"
                  >
                    <b className="font-semibold">{title}</b>
                    <br />
                    <span data-score className="font-mono text-relay">
                      AI score 92
                    </span>
                  </div>
                ) : (
                  <div key={title} className="rounded-xl bg-white p-3 text-sm">
                    <b className="font-semibold">{title}</b>
                    <br />
                    <span className="text-graphite">{sub}</span>
                  </div>
                ),
              )}
            </div>
          ))}
        </div>
      </div>
      <div data-why className="flex items-center gap-2.5 rounded-[14px] bg-white px-4 py-3 text-sm">
        <span className="size-2 flex-none rounded-full bg-relay" />
        <span>
          <b className="font-semibold">Why 92:</b> budget stated, timeline under 30 days, decision maker on the thread.
        </span>
      </div>
    </div>
  );
}
