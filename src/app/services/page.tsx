import type { Metadata } from "next";
import { CtaBand } from "@/components/cta-band";
import { Faq } from "@/components/faq";
import { FrameHero } from "@/components/frame-hero";
import { palettes } from "@/lib/palettes";
import { Reveal } from "@/components/reveal";
import { SiteFooter } from "@/components/site-footer";
import { ServicePanels, type ServicePanel } from "@/components/service-panels";
import { SplitHeadline } from "@/components/split-headline";

export const metadata: Metadata = {
  title: "Services",
  description: "AI agents, document AI, CRMs and internal tools, and commerce and mobile apps, each proven in a product you can open.",
};

const services: ServicePanel[] = [
  { title: "AI agents and automation", line: "Assistants that answer, sort and follow up, with a person approving each step.", tags: ["LLM agents", "workflows", "approvals"], proof: { name: "Relay", href: "/work/relay" }, bg: "#c9c6f6", fg: "#1e1a6b", sub: "#4f46e5", a: "#a5a1ff", b: "#1e1a7a", art: "rings", hue: [248, 265] },
  { title: "Document AI and search", line: "Read invoices and files, check the numbers, and answer with the page they came from.", tags: ["OCR", "review queue", "cited answers"], proof: { name: "LedgerLens", href: "/work/ledgerlens" }, bg: "#bfeedd", fg: "#053b2c", sub: "#047857", a: "#34d399", b: "#03140e", art: "streams", hue: [150, 170] },
  { title: "CRMs and internal tools", line: "Dashboards and back-office tools your team opens every morning.", tags: ["dashboards", "roles", "audit log"], proof: { name: "Relay", href: "/work/relay" }, bg: "#f6c7ae", fg: "#4a1406", sub: "#c2522d", a: "#ffc2a3", b: "#4a1406", art: "gauges", hue: [12, 30] },
  { title: "Commerce and mobile apps", line: "Storefronts, admin and rider apps on one system, updated live.", tags: ["storefronts", "stock", "live tracking"], proof: { name: "MarketFlow", href: "/work/marketflow" }, bg: "#dfe8a6", fg: "#2a3209", sub: "#5e6b1f", a: "#e6f08a", b: "#20260a", art: "orbits", hue: [66, 80] },
];

const plans = [
  { name: "Prototype sprint", time: "2 weeks", body: "Your riskiest feature, working, plus a build plan.", bg: "#ecebe1", fg: "#111214" },
  { name: "Fixed-scope build", time: "6 to 12 weeks", body: "One complete journey shipped, with agreed tests.", featured: true, bg: "#ff5a36", fg: "#111214" },
  { name: "Product team", time: "Monthly", body: "A senior team on your roadmap, demo every week.", bg: "#13372b", fg: "#ffffff" },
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

      <section id="list" className="scroll-mt-24 px-[var(--gut)] pt-16 pb-12 md:pt-24">
        <ServicePanels items={services} />
      </section>

      <section className="px-5 py-12 md:px-8">
        <div className="mx-auto max-w-[1240px]">
          <Reveal>
            <SplitHeadline as="h2" text="Ways to work together." className="mb-10 text-[34px] leading-[1.05] font-medium tracking-[-0.03em] md:text-[56px]" />
          </Reveal>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {plans.map((pl, i) => (
              <Reveal key={pl.name} delay={i * 0.05}>
                <div className="flex h-full min-h-[240px] flex-col justify-between gap-8 rounded-[26px] p-6 md:p-7" style={{ background: pl.bg, color: pl.fg }}>
                  <div className="flex items-start justify-between gap-3">
                    <span className="rounded-full border border-current px-3 py-1 font-mono text-sm whitespace-nowrap">{pl.time}</span>
                    {pl.featured && (
                      <span className="rounded-full bg-ink px-3 py-1 text-[13px] font-semibold whitespace-nowrap text-white">Most common</span>
                    )}
                  </div>
                  <div className="flex flex-col gap-2">
                    <b className="text-[26px] leading-tight font-semibold tracking-[-0.02em]">{pl.name}</b>
                    <p className="m-0 text-base leading-[1.5] opacity-85">{pl.body}</p>
                  </div>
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
