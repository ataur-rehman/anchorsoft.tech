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
  { title: "Show, then tell", body: "Every claim links to something you can click.", bg: "#f6c7ae", fg: "#4a1406", a: "#ffc2a3", b: "#4a1406" },
  { title: "Small and senior", body: "The people building it are on your calls.", bg: "#c9c6f6", fg: "#1e1a6b", a: "#a5a1ff", b: "#1e1a7a" },
  { title: "Boring where it matters", body: "Typed code, tests and logs that outlast launch.", bg: "#bfeedd", fg: "#053b2c", a: "#34d399", b: "#03140e" },
  { title: "Honest numbers", body: "Real test results, even the imperfect ones.", bg: "#dfe8a6", fg: "#2a3209", a: "#e6f08a", b: "#20260a" },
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
                <div className="group flex h-full min-h-[320px] flex-col justify-between gap-6 rounded-[26px] p-6" style={{ background: v.bg, color: v.fg }}>
                  <b className="text-[24px] leading-tight font-semibold tracking-[-0.02em]">{v.title}</b>
                  <span className="grid place-items-center">
                    <span className="art-disc aspect-square w-[52%] rounded-full transition-transform duration-700 group-hover:scale-110" style={{ "--a": v.a, "--b": v.b, animationDelay: `${i * -5}s` } as React.CSSProperties} aria-hidden="true" />
                  </span>
                  <p className="m-0 text-[16px] leading-[1.5] opacity-85">{v.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-12 md:px-8">
        <Reveal>
          <div className="mx-auto flex max-w-[1240px] flex-col gap-8 rounded-[28px] bg-[#232427] p-7 text-white md:rounded-[36px] md:p-12">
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
