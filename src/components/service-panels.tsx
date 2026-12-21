"use client";

import { Fragment } from "react";
import { LineArt, type LineArtMode } from "./line-art";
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
  art: LineArtMode;
  hue: [number, number];
};

/**
 * One colour panel per service, each with its own moving line art. The
 * panels stack as you scroll; a row of tabs above them jumps to each one.
 */
export function ServicePanels({ items }: { items: ServicePanel[] }) {
  return (
    <div className="flex flex-col gap-4">
      <nav aria-label="Services" className="-mx-5 mb-4 flex gap-2 overflow-x-auto px-5 py-1 [scrollbar-width:none] md:mx-0 [&::-webkit-scrollbar]:hidden md:flex-wrap md:justify-center md:px-0">
        {items.map((it, i) => (
          <a
            key={it.title}
            href={`#service-${i + 1}`}
            className="inline-flex shrink-0 items-center gap-2.5 rounded-full bg-white px-4 py-2.5 text-[15px] font-medium whitespace-nowrap text-ink no-underline ring-1 ring-black/10 transition-colors duration-300 hover:bg-black/5"
          >
            <span className="size-2.5 rounded-full" style={{ background: it.sub }} aria-hidden="true" />
            {it.title}
          </a>
        ))}
      </nav>

      {items.map((it, i) => (
        <Fragment key={it.title}>
        <span id={`service-${i + 1}`} className="-mb-4 block" aria-hidden="true" />
        <div className="md:sticky" style={{ top: 100 + i * 18 }}>
          <SiteLink
            href={it.proof.href}
            className="group relative grid min-h-[440px] grid-cols-1 gap-6 overflow-hidden rounded-[28px] p-5 pb-24 no-underline md:min-h-[460px] md:grid-cols-12 md:gap-10 md:rounded-[36px] md:p-8 md:pb-8"
            style={{ background: it.bg, color: it.fg }}
          >
            <span className="relative grid aspect-[4/3] place-items-center overflow-hidden rounded-[22px] md:col-span-5 md:aspect-auto" style={{ background: it.b }}>
              <span className="absolute inset-0 transition-transform duration-700 group-hover:scale-105">
                <LineArt mode={it.art} hue={it.hue} bg={it.b} />
              </span>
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
        </Fragment>
      ))}
    </div>
  );
}
