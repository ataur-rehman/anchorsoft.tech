import type { Metadata } from "next";
import { CtaBand } from "@/components/cta-band";
import { GoArrow } from "@/components/go-arrow";
import { LiveVisual } from "@/components/live-visuals";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { SiteFooter } from "@/components/site-footer";
import { SiteLink } from "@/components/site-link";
import { products } from "@/lib/products";

export const metadata: Metadata = {
  title: "Work",
  description: "Relay, LedgerLens and MarketFlow: three complete products, each a working demo.",
};

export default function WorkPage() {
  return (
    <main>
      <PageHero eyebrow="work" title="Three products. Open any of them." accent="Open" aside="Each one runs a full business journey, start to finish." />

      <section className="px-5 pt-20 pb-12 md:px-8 md:pt-24">
        <div className="mx-auto flex max-w-[1240px] flex-col gap-6">
          {products.map((p, i) => (
            <Reveal key={p.slug}>
              <SiteLink
                href={`/work/${p.slug}`}
                className="cut spot group grid grid-cols-1 gap-8 p-6 text-white no-underline md:grid-cols-12 md:p-10"
                style={{ "--s": "#f7f7f4", background: p.accent } as React.CSSProperties}
              >
                <div className="tab">
                  <span className="go bg-ink text-white" aria-hidden="true">
                    <GoArrow />
                  </span>
                </div>
                <div className="flex flex-col justify-between gap-6 pr-14 md:col-span-5 md:pr-0">
                  <span className="font-mono text-sm opacity-70">0{i + 1} · {p.category}</span>
                  <div className="flex flex-col gap-4">
                    <h2 className="m-0 text-[48px] leading-none font-medium tracking-[-0.04em] transition-transform duration-300 group-hover:translate-x-1.5 md:text-[72px]">
                      {p.name}
                    </h2>
                    <p className="m-0 max-w-[22em] text-lg leading-[1.4] opacity-85">{p.cardBlurb}</p>
                  </div>
                </div>
                <div className="h-[300px] md:col-span-7 md:h-[380px]">
                  <LiveVisual slug={p.slug} dark />
                </div>
              </SiteLink>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBand />
      <SiteFooter />
    </main>
  );
}
