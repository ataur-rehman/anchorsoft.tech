import type { Metadata } from "next";
import { CtaBand } from "@/components/cta-band";
import { PageHero } from "@/components/page-hero";
import { WorkIndex } from "@/components/work-index";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: "Work",
  description: "Relay, LedgerLens and MarketFlow: three complete products, each a working demo.",
};

export default function WorkPage() {
  return (
    <main>
      <PageHero eyebrow="work" title="The work." accent="work." aside="Three products of our own, not client work. Hover one to see it run, click to open it." />

      <section className="px-5 py-20 md:px-8 md:py-24">
        <div className="mx-auto max-w-[1240px]">
          <WorkIndex />
        </div>
      </section>

      <CtaBand />
      <SiteFooter />
    </main>
  );
}
