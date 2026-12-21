import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { CtaBand } from "@/components/cta-band";
import { Faq } from "@/components/faq";
import { FrameHero } from "@/components/frame-hero";
import { palettes } from "@/lib/palettes";
import { Reveal } from "@/components/reveal";
import { SiteFooter } from "@/components/site-footer";
import { SiteLink } from "@/components/site-link";
import { SplitHeadline } from "@/components/split-headline";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Services",
  description: "AI agents, document AI, CRMs and internal tools, and commerce and mobile apps, each proven in a product you can open.",
};

const services = [
  { title: "AI agents and automation", tags: ["LLM agents", "workflows"], proof: { name: "Relay", href: "/work/relay", color: "#4f46e5" } },
  { title: "Document AI and search", tags: ["OCR", "cited answers"], proof: { name: "LedgerLens", href: "/work/ledgerlens", color: "#047857" } },
  { title: "CRMs and internal tools", tags: ["dashboards", "roles"], proof: { name: "Relay", href: "/work/relay", color: "#4f46e5" } },
  { title: "Commerce and mobile apps", tags: ["storefronts", "live tracking"], proof: { name: "MarketFlow", href: "/work/marketflow", color: "#1f7a4d" } },
];

const plans = [
  { name: "Prototype sprint", time: "2 weeks", body: "Your riskiest feature, working, plus a build plan." },
  { name: "Fixed-scope build", time: "6 to 12 weeks", body: "One complete journey shipped, with agreed tests.", featured: true },
  { name: "Product team", time: "Monthly", body: "A senior team on your roadmap, demo every week." },
];

const faqs: [string, string][] = [
  ["How does the time difference work?", "We are in Pakistan (UTC+5). Gulf clients share our whole day, UK clients get the afternoon, and US and Canada clients get a fixed early-morning window, plus written updates and a weekly demo."],
  ["Who owns the code?", "You do. The repository is yours from day one, and handover includes documentation and a recorded walkthrough."],
  ["Can you join an existing codebase?", "Yes. We start with a short audit, agree on conventions, then ship in small, reviewed pull requests."],
  ["Which AI models do you use?", "Whichever fits the job and your data rules. We design for swapping providers and never send real customer data to a demo."],
];

export default function ServicesPage() {
  return (
    <main>
      <FrameHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
        word="Services"
        line="Four things we build, each proven in a product you can open."
        palette={palettes.services}
        tint="#ece6ff"
        seed={4}
        actions={[
          { label: "What we build", href: "#list", down: true, bg: "#4f46e5", fg: "#ffffff" },
          { label: "Questions", href: "#faq", down: true, bg: "#c9c6f6", fg: "#2b2596" },
        ]}
      />

      <section id="list" className="scroll-mt-24 px-5 pt-20 pb-12 md:px-8 md:pt-24">
        <div className="mx-auto grid max-w-[1240px] grid-cols-1 gap-4 md:grid-cols-2">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={(i % 2) * 0.06}>
              <SiteLink
                href={s.proof.href}
                className="group relative flex h-full min-h-[260px] flex-col justify-between gap-10 overflow-hidden rounded-3xl bg-white p-7 no-underline ring-1 ring-line transition-shadow duration-300 hover:ring-ink md:p-9"
              >
                <span
                  className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100"
                  style={{ background: s.proof.color }}
                  aria-hidden="true"
                />
                <div className="flex items-start justify-between gap-6">
                  <span className="font-mono text-sm text-graphite">0{i + 1}</span>
                  <span className="grid size-12 place-items-center rounded-full bg-ink text-white transition-transform duration-300 group-hover:-rotate-45">
                    <ArrowRight size={20} aria-hidden="true" />
                  </span>
                </div>
                <div className="flex flex-col gap-3">
                  <h3 className="m-0 text-[30px] leading-[1.05] font-medium tracking-[-0.025em] md:text-[38px]">{s.title}</h3>
                  <span className="font-mono text-sm text-graphite">
                    {s.tags.join(" · ")} · <span style={{ color: s.proof.color }}>see {s.proof.name}</span>
                  </span>
                </div>
              </SiteLink>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="px-5 py-12 md:px-8">
        <div className="mx-auto max-w-[1240px]">
          <Reveal>
            <SplitHeadline as="h2" text="Ways to work together." className="mb-10 text-[34px] leading-[1.05] font-medium tracking-[-0.03em] md:text-[56px]" />
          </Reveal>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {plans.map((pl, i) => (
              <Reveal key={pl.name} delay={i * 0.05}>
                <div
                  className={cn(
                    "flex h-full flex-col gap-3 rounded-3xl border p-7 transition-transform duration-300 hover:-translate-y-1",
                    pl.featured ? "border-night bg-night text-white" : "border-line bg-white text-ink",
                  )}
                >
                  <div className="flex items-center justify-between gap-3">
                    <b className="text-[22px] font-semibold">{pl.name}</b>
                    {pl.featured && (
                      <span className="rounded-full bg-coral px-2.5 py-1 text-[13px] font-semibold text-ink">Most common</span>
                    )}
                  </div>
                  <span className={cn("font-mono text-sm", pl.featured ? "text-coral-soft" : "text-rust")}>{pl.time}</span>
                  <p className={cn("m-0 text-base leading-[1.55]", pl.featured ? "text-mist" : "text-graphite")}>{pl.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="scroll-mt-24 px-5 py-12 md:px-8">
        <div className="mx-auto max-w-[1240px]">
          <SplitHeadline as="h2" text="Common questions." className="mb-8 text-[34px] leading-[1.05] font-medium tracking-[-0.03em] md:text-[56px]" />
          <Faq items={faqs} />
        </div>
      </section>

      <CtaBand />
      <SiteFooter />
    </main>
  );
}
