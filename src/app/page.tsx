import { ArchScene } from "@/components/arch-scene";
import { CtaBand } from "@/components/cta-band";
import { HeroGlow } from "@/components/hero-glow";
import { Magnetic } from "@/components/magnetic";
import { Marquee } from "@/components/marquee";
import { ProcessLine } from "@/components/process-line";
import { Reveal } from "@/components/reveal";
import { ServiceTiles } from "@/components/service-tiles";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SiteLink } from "@/components/site-link";
import { SplitHeadline } from "@/components/split-headline";
import { VelocityBand } from "@/components/velocity-band";
import { WorldClocks } from "@/components/world-clocks";
import { ProductStories } from "@/components/product-story";
import { stories } from "@/lib/stories";

const industries = ["Real estate", "Agencies", "Accounting firms", "Retail", "Delivery", "Professional services", "Service businesses"];


export default function Home() {
  return (
    <main>
      {/* Hero */}
      <div className="relative overflow-hidden bg-night px-5 pt-5 text-[#ececea] md:px-8">
        <HeroGlow />
        <SiteHeader />
        <div className="relative mx-auto grid min-h-[calc(100svh-120px)] max-w-[1240px] grid-cols-1 items-center gap-6 py-12 md:grid-cols-12 md:gap-4 md:py-16">
          <div className="flex flex-col gap-8 md:col-span-7">
            <SplitHeadline
              text="We build AI software that does real work."
              accent="real"
              delay={0.15}
              className="text-[48px] leading-[0.98] font-medium tracking-[-0.045em] text-white sm:text-[64px] lg:text-[88px]"
            />
            <Reveal delay={0.6} className="flex flex-col gap-7">
              <p className="m-0 max-w-[26em] text-lg leading-[1.5] text-mist">
                Sales assistants, document readers and online stores. Try the three we built before you hire us.
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <Magnetic>
                  <SiteLink href="/contact" className="inline-block rounded-full bg-coral px-6 py-[15px] font-semibold text-ink no-underline">
                    Book a 30-minute call
                  </SiteLink>
                </Magnetic>
                <SiteLink href="#work" className="rounded-full px-5 py-[15px] font-medium text-white no-underline underline-offset-4 hover:underline">
                  See them work ↓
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
        <Marquee items={industries} className="-mx-5 border-t border-rim py-5 font-mono text-sm text-muted md:-mx-8" />
      </div>

      <section className="pt-16 md:pt-24">
        <VelocityBand words={["Answer leads", "Read invoices", "Deliver orders"]} />
        <VelocityBand words={["Book meetings", "Cite sources", "Track riders"]} direction={-1} outline />
      </section>

      <section id="work" className="px-5 py-20 md:px-8 md:py-28">
        <div className="mx-auto max-w-[1240px]">
          <div className="mb-12 flex flex-col gap-4">
            <SplitHeadline as="h2" text="Three products. Watch each one work." accent="work." className="max-w-[14em] text-[34px] leading-[1.05] font-medium tracking-[-0.03em] md:text-[56px]" />
            <p className="m-0 max-w-[32em] text-lg text-graphite">Each demo plays on its own. Click a step to jump to it.</p>
          </div>
          <ProductStories stories={stories} />
        </div>
      </section>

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
          <SplitHeadline as="h2" text="How a project runs." className="mb-14 max-w-[17em] text-[34px] leading-[1.05] font-medium tracking-[-0.03em] md:text-[56px]" />
          <ProcessLine />
          <div className="mt-24 flex flex-col gap-8">
            <SplitHeadline as="h2" text="We work in your hours." className="text-[34px] leading-[1.05] font-medium tracking-[-0.03em] md:text-[56px]" />
            <WorldClocks />
          </div>
        </div>
      </section>

      <div id="contact">
        <CtaBand title={"Have a product to build? Let\u2019s talk."} />
      </div>
      <SiteFooter />
    </main>
  );
}
