import { HomeHero } from "@/components/home-hero";
import { ScrollText } from "@/components/scroll-text";
import { StackedPills } from "@/components/stacked-pills";
import { CtaBand } from "@/components/cta-band";
import { Marquee } from "@/components/marquee";
import { ProcessLine } from "@/components/process-line";
import { ServiceTiles } from "@/components/service-tiles";
import { SiteFooter } from "@/components/site-footer";
import { SplitHeadline } from "@/components/split-headline";
import { VelocityBand } from "@/components/velocity-band";
import { WorldClocks } from "@/components/world-clocks";
import { ArrowLink } from "@/components/notch-action";
import { ProductStories } from "@/components/product-story";
import { stories } from "@/lib/stories";

const industries = ["Real estate", "Agencies", "Accounting firms", "Retail", "Delivery", "Professional services", "Service businesses"];


export default function Home() {
  return (
    <main>
      <HomeHero />
      <Marquee items={industries} className="mt-6 overflow-hidden py-4 font-mono text-sm text-graphite" />

      {/* Statement */}
      <section className="px-5 pt-20 pb-10 md:px-8 md:pt-32">
        <div className="mx-auto max-w-[1240px] md:pl-[25%]">
          <ScrollText
            text="We design, build and run AI software for growing businesses. It answers leads, reads documents and runs deliveries, and a person stays in charge."
            className="text-[30px] leading-[1.12] font-medium tracking-[-0.03em] md:text-[48px]"
          />
        </div>
      </section>

      <StackedPills />

      <section className="pt-16 md:pt-24">
        <VelocityBand words={["Answer leads", "Read invoices", "Deliver orders", "Book meetings", "Track riders"]} />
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
      <section id="services" className="px-5 py-20 md:px-8 md:py-28">
        <div className="mx-auto max-w-[1240px]">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <SplitHeadline as="h2" text="What we build." className="text-[34px] leading-[1.05] font-medium tracking-[-0.03em] md:text-[56px]" />
            <ArrowLink href="/services">All services</ArrowLink>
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
        <CtaBand />
      </div>
      <SiteFooter />
    </main>
  );
}
