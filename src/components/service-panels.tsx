"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { NotchArrow } from "./notch-action";
import { SiteLink } from "./site-link";

export type ServicePanel = {
  title: string;
  line: string;
  tags: string[];
  proof: { name: string; href: string };
  bg: string;
  fg: string;
  sub: string;
  a: string;
  b: string;
};

/**
 * One colour panel per service. The panels stack as you scroll, and a row of
 * pill tabs above them lights up for the panel in view and jumps to it.
 */
export function ServicePanels({ items }: { items: ServicePanel[] }) {
  const refs = useRef<(HTMLDivElement | null)[]>([]);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i));
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="flex flex-col gap-4">
      <div className="sticky top-[76px] z-10 -mx-5 flex gap-2 overflow-x-auto px-5 py-2 md:top-[100px] md:mx-0 md:flex-wrap md:justify-center md:px-0">
        {items.map((it, i) => (
          <button
            key={it.title}
            type="button"
            onClick={() => refs.current[i]?.scrollIntoView({ behavior: "smooth", block: "center" })}
            className={cn(
              "shrink-0 cursor-pointer rounded-full px-4 py-2.5 text-[15px] font-medium whitespace-nowrap ring-1 transition-colors duration-300",
              i === active ? "ring-transparent" : "bg-paper/90 text-ink ring-black/10 backdrop-blur",
            )}
            style={i === active ? { background: it.bg, color: it.fg } : undefined}
          >
            {it.title}
          </button>
        ))}
      </div>

      {items.map((it, i) => (
        <div
          key={it.title}
          ref={(el) => {
            refs.current[i] = el;
          }}
          data-i={i}
          className="md:sticky"
          style={{ top: 170 + i * 18 }}
        >
          <SiteLink
            href={it.proof.href}
            className="group relative grid min-h-[440px] grid-cols-1 gap-6 overflow-hidden rounded-[28px] p-5 pb-24 no-underline md:min-h-[460px] md:grid-cols-12 md:gap-10 md:rounded-[36px] md:p-8 md:pb-8"
            style={{ background: it.bg, color: it.fg }}
          >
            <span className="relative grid aspect-[4/3] place-items-center overflow-hidden rounded-[22px] md:col-span-5 md:aspect-auto" style={{ background: it.b }}>
              <span className="art-disc aspect-square w-[62%] max-w-[280px] rounded-full transition-transform duration-700 group-hover:scale-110" style={{ "--a": it.a, "--b": it.b, animationDelay: `${i * -4}s` } as React.CSSProperties} />
            </span>
            <span className="flex flex-col justify-center gap-5 md:col-span-7 md:pr-6">
              <span className="font-mono text-sm opacity-70">0{i + 1}</span>
              <span className="text-[34px] leading-[1.02] font-semibold tracking-[-0.03em] md:text-[52px]">{it.title}</span>
              <span className="max-w-[22em] text-[20px] leading-snug font-medium md:text-[26px]" style={{ color: it.sub }}>
                {it.line}
              </span>
              <span className="flex flex-wrap gap-2">
                {it.tags.map((t) => (
                  <span key={t} className="rounded-full border border-current px-3 py-1 text-sm opacity-80">
                    {t}
                  </span>
                ))}
              </span>
            </span>
            <NotchArrow label={`See ${it.proof.name}`} />
          </SiteLink>
        </div>
      ))}
    </div>
  );
}
