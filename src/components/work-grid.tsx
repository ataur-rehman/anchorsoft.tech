"use client";

import { useState } from "react";
import { products } from "@/lib/products";
import { cn } from "@/lib/utils";
import { GoArrow } from "./go-arrow";
import { SiteLink } from "./site-link";

const filters = [
  { id: "all", label: "All work", match: () => true },
  { id: "ai", label: "AI", match: (s: string) => s !== "marketflow" },
  { id: "commerce", label: "Commerce", match: (s: string) => s === "marketflow" },
] as const;

const cardBg: Record<string, string> = {
  relay: "#4f46e5",
  ledgerlens: "#1b2a4a",
  marketflow: "#1f7a4d",
};

export function WorkGrid() {
  const [filter, setFilter] = useState<(typeof filters)[number]["id"]>("all");
  const active = filters.find((f) => f.id === filter)!;

  return (
    <>
      <div className="mb-9 flex flex-wrap items-end justify-between gap-6">
        <h2 className="m-0 max-w-[14em] text-[34px] leading-[1.05] font-medium tracking-[-0.03em] md:text-5xl">
          Three products, each one a complete business journey.
        </h2>
        <div role="group" aria-label="Filter work" className="flex rounded-full border border-line bg-white p-1 text-[15px]">
          {filters.map((f) => (
            <button
              key={f.id}
              type="button"
              aria-pressed={filter === f.id}
              onClick={() => setFilter(f.id)}
              className={cn(
                "min-h-11 cursor-pointer rounded-full px-[18px] transition-colors duration-200",
                filter === f.id ? "bg-ink text-white" : "text-graphite hover:text-ink",
              )}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {products.map((p) => {
          const on = active.match(p.slug);
          return (
            <article
              key={p.slug}
              className={cn(
                "cut flex min-h-[400px] md:min-h-[480px] flex-col gap-3.5 p-7 text-white transition-[opacity,filter] duration-300",
                !on && "opacity-30 saturate-50",
              )}
              style={{ "--s": "#f7f7f4", background: cardBg[p.slug] } as React.CSSProperties}
              aria-hidden={!on || undefined}
            >
              <div className="tab">
                <SiteLink
                  className="go bg-ink text-white"
                  href={`/work/${p.slug}`}
                  aria-label={`Open ${p.name} case study`}
                  tabIndex={on ? undefined : -1}
                >
                  <GoArrow />
                </SiteLink>
              </div>
              <span className="text-[15px] opacity-80">{p.category}</span>
              <h3 className="m-0 text-[34px] font-medium tracking-[-0.025em]">{p.name}</h3>
              <p className="m-0 text-base leading-normal opacity-90">{p.cardBlurb}</p>
              <div className="mt-auto">
                <CardVisual slug={p.slug} />
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
}

function CardVisual({ slug }: { slug: string }) {
  if (slug === "relay")
    return (
      <div className="flex flex-col gap-2.5 rounded-[18px] bg-white/12 p-4">
        <div className="flex h-[90px] items-end gap-2">
          {[40, 55, 48, 72].map((h) => (
            <span key={h} className="flex-1 rounded-md bg-white/35" style={{ height: `${h}%` }} />
          ))}
          <span className="h-full flex-1 rounded-md bg-white" />
        </div>
        <span className="font-mono text-[13px] opacity-90">Next.js · FastAPI · LLM structured output</span>
      </div>
    );
  if (slug === "ledgerlens")
    return (
      <div className="grid grid-cols-2 gap-2.5">
        <div className="flex flex-col gap-1.5 rounded-[14px] bg-white p-3.5 text-[13px] text-ledger">
          <b className="font-semibold">INVOICE #024</b>
          <span className="text-graphite">Northstar Supplies</span>
          <span className="h-1.5 rounded bg-[#e3e2dc]" />
          <span className="h-1.5 w-[70%] rounded bg-[#e3e2dc]" />
          <span className="rounded-md bg-teal/15 px-1.5 py-1 font-semibold text-teal-ink">Total $1,296</span>
        </div>
        <div className="rounded-[14px] bg-white/10 p-3.5 font-mono text-[13px] leading-[1.9]">
          vendor <span className="text-teal-glow">Northstar</span>
          <br />
          amount <span className="text-teal-glow">$1,296</span>
          <br />
          source <span className="text-teal-glow">p.1</span>
        </div>
      </div>
    );
  return (
    <div className="flex flex-col gap-3 rounded-[18px] bg-white p-4 text-ink">
      <div className="flex justify-between text-sm">
        <b className="font-semibold">Order #1042</b>
        <span className="font-semibold text-market">Rider assigned</span>
      </div>
      <div className="flex gap-1.5">
        {[1, 1, 1, 0].map((on, i) => (
          <span key={i} className={cn("h-1.5 flex-1 rounded-full", on ? "bg-market" : "bg-[#dcdcd6]")} />
        ))}
      </div>
      <div className="flex justify-between font-mono text-[13px] text-graphite">
        <span>placed</span>
        <span>packed</span>
        <span>en route</span>
        <span>delivered</span>
      </div>
    </div>
  );
}
