import type { Metadata } from "next";
import { CtaBand } from "@/components/cta-band";
import { FrameHero } from "@/components/frame-hero";
import { palettes } from "@/lib/palettes";
import { Reveal } from "@/components/reveal";
import { ScrollText } from "@/components/scroll-text";
import { SiteFooter } from "@/components/site-footer";
import { SplitHeadline } from "@/components/split-headline";

export const metadata: Metadata = {
  title: "About",
  description: "A senior software team in Pakistan, building for clients in North America, the UK and the Gulf.",
};

const values = [
  { title: "Show, then tell", body: "Every claim links to something you can click.", color: "#ff5a36" },
  { title: "Small and senior", body: "The people building it are on your calls.", color: "#4f46e5" },
  { title: "Boring where it matters", body: "Typed code, tests and logs that outlast launch.", color: "#10b981" },
  { title: "Honest numbers", body: "Real test results, even the imperfect ones.", color: "#1f7a4d" },
];

const facts = [
  ["Based in", "Pakistan · PKT, UTC+5"],
  ["Working with", "US, Canada, UK and the Gulf"],
  ["Gulf overlap", "Full working day"],
  ["UK and North America", "UK afternoons, US and Canada mornings"],
];

export default function AboutPage() {
  return (
    <main>
      <FrameHero
        crumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
        word="About us"
        line="Built in Pakistan. Shipped worldwide."
        palette={palettes.about}
        tint="#f6e2d0"
        seed={5}
        actions={[
          { label: "Our story", href: "#story", down: true, bg: "#7c4f32", fg: "#ffffff" },
          { label: "Book a call", href: "/contact", bg: "#f1d5bd", fg: "#5a3018" },
        ]}
      />

      <section id="story" className="scroll-mt-24 px-5 pt-20 pb-12 md:px-8 md:pt-24">
        <div className="mx-auto grid max-w-[1240px] grid-cols-1 gap-4 md:grid-cols-12 md:gap-6">
          <span className="font-mono text-sm text-graphite md:col-span-3">our story</span>
          <ScrollText
            text="Before we asked anyone to hire us, we built three complete products: an AI sales CRM, a document AI workspace and a commerce platform. Each one is open for you to try."
            className="text-[28px] leading-[1.2] font-medium tracking-[-0.025em] md:col-span-9 md:text-[44px]"
          />
        </div>
      </section>

      <section className="px-5 py-12 md:px-8">
        <div className="mx-auto max-w-[1240px]">
          <SplitHeadline as="h2" text="How we work." className="mb-4 text-[34px] leading-[1.05] font-medium tracking-[-0.03em] md:text-[56px]" />
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.05}>
                <div className="group flex h-full flex-col gap-2.5 rounded-3xl border border-line bg-white p-[26px] transition-colors duration-300 hover:border-ink">
                  <span className="size-9 rounded-[10px_0_10px_10px] transition-transform duration-500 group-hover:rotate-[270deg]" style={{ background: v.color }} aria-hidden="true" />
                  <b className="text-xl font-semibold">{v.title}</b>
                  <p className="m-0 text-[15px] leading-[1.55] text-graphite">{v.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-12 md:px-8">
        <Reveal>
          <div className="mx-auto flex max-w-[1240px] flex-col gap-8 rounded-[28px] bg-night p-7 text-white md:p-12">
            <h2 className="m-0 text-[32px] leading-[1.05] font-medium tracking-[-0.03em] md:text-[48px]">
              When we are online.
            </h2>
            <dl className="m-0 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {facts.map(([k, v]) => (
                <div key={k} className="flex flex-col gap-1.5 border-t border-edge pt-3.5">
                  <dt className="text-sm text-muted">{k}</dt>
                  <dd className="m-0 text-xl font-medium">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </section>

      <CtaBand />
      <SiteFooter />
    </main>
  );
}
