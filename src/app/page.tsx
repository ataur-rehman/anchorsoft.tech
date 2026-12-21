import { ArchScene } from "@/components/arch-scene";
import { CtaBand } from "@/components/cta-band";
import { Magnetic } from "@/components/magnetic";
import { Marquee } from "@/components/marquee";
import { ProcessLine } from "@/components/process-line";
import { Reveal } from "@/components/reveal";
import { ServiceTiles } from "@/components/service-tiles";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SiteLink } from "@/components/site-link";
import { SplitHeadline } from "@/components/split-headline";
import { TimezoneBar } from "@/components/timezone-bar";
import { WorkShowcase } from "@/components/work-showcase";

const stack = ["Next.js", "TypeScript", "FastAPI", "PostgreSQL", "LLM agents", "OCR", "React Native", "Stripe", "Playwright tests"];

const notes = [
  { product: "LedgerLens", title: "Every answer cites its page" },
  { product: "MarketFlow", title: "No overselling when orders race" },
  { product: "Relay", title: "Safe retries when email fails" },
];

export default function Home() {
  return (
    <main>
      {/* Hero */}
      <div className="relative overflow-hidden bg-night px-5 pt-5 text-[#ececea] md:px-8">
        <SiteHeader />
        <div className="mx-auto grid min-h-[calc(100svh-120px)] max-w-[1240px] grid-cols-1 items-center gap-6 py-12 md:grid-cols-12 md:gap-4 md:py-16">
          <div className="flex flex-col gap-8 md:col-span-7">
            <SplitHeadline
              text="Software you can click before you sign."
              accent="click"
              delay={0.15}
              className="text-[48px] leading-[0.98] font-medium tracking-[-0.045em] text-white sm:text-[64px] lg:text-[88px]"
            />
            <Reveal delay={0.6} className="flex flex-col gap-7">
              <p className="m-0 max-w-[26em] text-lg leading-[1.5] text-mist">
                AI, CRM, document and commerce products. Every project is a working demo.
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <Magnetic>
                  <SiteLink href="/contact" className="inline-block rounded-full bg-coral px-6 py-[15px] font-semibold text-ink no-underline">
                    Book a 30-minute call
                  </SiteLink>
                </Magnetic>
                <SiteLink href="#work" className="rounded-full px-5 py-[15px] font-medium text-white no-underline underline-offset-4 hover:underline">
                  See the work ↓
                </SiteLink>
              </div>
            </Reveal>
          </div>
          <div className="order-first md:order-none md:col-span-5">
            <div className="mx-auto w-[62%] max-w-[420px] md:w-full">
              <ArchScene />
            </div>
          </div>
        </div>
        <Marquee items={stack} className="-mx-5 border-t border-rim py-5 font-mono text-sm text-muted md:-mx-8" />
      </div>

      <WorkShowcase />

      {/* Services */}
      <section id="services" className="bg-night px-5 py-20 md:px-8 md:py-28">
        <div className="mx-auto max-w-[1240px]">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <SplitHeadline as="h2" text="What we build." className="text-[34px] leading-[1.05] font-medium tracking-[-0.03em] text-white md:text-[56px]" />
            <SiteLink href="/services" className="text-mist no-underline hover:text-white">
              All services →
            </SiteLink>
          </div>
          <ServiceTiles />
        </div>
      </section>

      {/* Process */}
      <section id="process" className="px-5 py-20 md:px-8 md:py-28">
        <div className="mx-auto max-w-[1240px]">
          <SplitHeadline as="h2" text="Shipped weekly. Across time zones." className="mb-14 max-w-[17em] text-[34px] leading-[1.05] font-medium tracking-[-0.03em] md:text-[56px]" />
          <ProcessLine />
          <Reveal className="mt-16">
            <TimezoneBar />
          </Reveal>
        </div>
      </section>

      {/* Engineering notes */}
      <section id="notes" className="px-5 pb-20 md:px-8 md:pb-28">
        <div className="mx-auto grid max-w-[1240px] grid-cols-1 gap-3 md:grid-cols-3 md:gap-4">
          {notes.map((n, i) => (
            <Reveal key={n.title} delay={i * 0.06}>
              <div className="group flex h-full flex-col gap-6 rounded-3xl border border-line bg-white p-6 transition-colors duration-300 hover:border-ink">
                <span className="font-mono text-[13px] text-graphite">
                  Note · {n.product}
                </span>
                <b className="text-2xl leading-tight font-semibold tracking-[-0.02em]">{n.title}</b>
                <span className="mt-auto h-0.5 w-8 bg-coral transition-[width] duration-300 group-hover:w-full" />
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <div id="contact">
        <CtaBand title={"Have a product to build? Let\u2019s talk."} />
      </div>
      <SiteFooter />
    </main>
  );
}
