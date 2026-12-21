import type { Metadata } from "next";
import { CtaBand } from "@/components/cta-band";
import { PageHero } from "@/components/page-hero";
import { ProductStories } from "@/components/product-story";
import { SiteFooter } from "@/components/site-footer";
import { stories } from "@/lib/stories";

export const metadata: Metadata = {
  title: "Work",
  description: "Relay, LedgerLens and MarketFlow: three complete products, each a working demo.",
};

export default function WorkPage() {
  return (
    <main>
      <PageHero eyebrow="work" title="Three products. Watch each one work." accent="work." aside="Each demo plays on its own. Click a step to jump to it, or the arrow for the full story." />

      <section className="px-5 py-20 md:px-8 md:py-24">
        <div className="mx-auto max-w-[1240px]">
          <ProductStories stories={stories} />
        </div>
      </section>

      <CtaBand />
      <SiteFooter />
    </main>
  );
}
