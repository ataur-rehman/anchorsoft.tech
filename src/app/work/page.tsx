import type { Metadata } from "next";
import { CtaBand } from "@/components/cta-band";
import { FrameHero } from "@/components/frame-hero";
import { palettes } from "@/lib/palettes";
import { WorkIndex } from "@/components/work-index";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: "Work",
  description: "Relay, LedgerLens and MarketFlow: three complete products, each a working demo.",
};

export default function WorkPage() {
  return (
    <main>
      <FrameHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Work" }]}
        word="The work"
        line="Three products of our own, not client work."
        palette={palettes.work}
        tint="#ffe3c6"
        seed={3}
        actions={[
          { label: "The three", href: "#list", down: true, bg: "#ff5a36", fg: "#111214" },
          { label: "Book a call", href: "/contact", bg: "#f6c7ae", fg: "#7a2410" },
        ]}
      />

      <section id="list" className="scroll-mt-24 px-5 pt-14 pb-4 md:px-8 md:pt-24">
        <div className="mx-auto max-w-[1240px]">
          <WorkIndex />
        </div>
      </section>

      <CtaBand />
      <SiteFooter />
    </main>
  );
}
