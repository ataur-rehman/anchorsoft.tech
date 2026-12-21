import type { Metadata } from "next";
import { Check } from "lucide-react";
import { CtaBand } from "@/components/cta-band";
import { GoArrow } from "@/components/go-arrow";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { SiteFooter } from "@/components/site-footer";
import { SiteLink } from "@/components/site-link";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Services",
  description: "AI agents, document AI, CRMs and internal tools, and commerce and mobile apps, each proven in a product you can open.",
};

const services = [
  {
    title: "AI agents and automation",
    body: "Lead qualification, follow-ups, inbox triage and workflow automation, with a person approving anything that leaves the building.",
    proof: { name: "Relay", href: "/work/relay", color: "#4f46e5" },
    items: ["LLM agents with structured output and reasons", "Email, calendar and CRM integrations", "n8n or custom workflows", "Run history, retries and human handoff"],
  },
  {
    title: "Document AI and search",
    body: "Turn PDFs, scans and photos into clean records, and let your team ask questions with answers that cite the page.",
    proof: { name: "LedgerLens", href: "/work/ledgerlens", color: "#0b6e66" },
    items: ["OCR and field extraction", "Review queues for low-confidence fields", "RAG search with citations", "Tenant isolation and audit logs"],
  },
  {
    title: "CRMs, dashboards and internal tools",
    body: "The tools your team lives in all day: pipelines, admin panels and dashboards that are fast and hard to misuse.",
    proof: { name: "Relay", href: "/work/relay", color: "#4f46e5" },
    items: ["Role-based access", "Meaningful charts and filters", "Keyboard-friendly interfaces", "Empty, loading and error states done properly"],
  },
  {
    title: "Commerce and mobile apps",
    body: "Storefronts, admin systems and companion mobile apps that stay in sync and never sell what you do not have.",
    proof: { name: "MarketFlow", href: "/work/marketflow", color: "#1f7a4d" },
    items: ["Next.js storefronts and checkout", "React Native or Flutter apps", "Live order tracking", "Stock rules and payment integration"],
  },
];

const plans = [
  { name: "Prototype sprint", time: "2 weeks", body: "A clickable, working prototype of your riskiest feature, with a written build plan." },
  { name: "Fixed-scope build", time: "6 to 12 weeks", body: "One complete business journey shipped to production, with acceptance tests agreed up front.", featured: true },
  { name: "Product team", time: "Monthly", body: "A dedicated senior team for ongoing features, with weekly demos and a shared roadmap." },
];

const faqs = [
  ["We are in the US, UK or Gulf. How does the time difference work?", "We are in Pakistan (UTC+5). Gulf clients share our whole day, UK clients get the afternoon, and US and Canada clients get a fixed early-morning window, plus written updates and a weekly demo."],
  ["Who owns the code?", "You do. The repository is yours from day one, and handover includes documentation and a recorded walkthrough."],
  ["Can you join an existing codebase?", "Yes. We start with a short audit, agree on conventions, then ship in small, reviewed pull requests."],
  ["Which AI models do you use?", "Whichever fits the job and your data rules. We design for swapping providers and never send real customer data to a demo."],
];

export default function ServicesPage() {
  return (
    <main>
      <PageHero
        eyebrow="Services"
        title="Four things we build, each proven in a product you can open."
        aside="We take on a small number of projects at a time, so a senior engineer is on every call and every pull request."
      />

      <section className="px-5 pt-20 pb-12 md:px-8 md:pt-24">
        <div className="mx-auto flex max-w-[1240px] flex-col gap-4">
          {services.map((s, i) => (
            <Reveal key={s.title}>
              <article
                className="cut grid grid-cols-1 gap-6 border border-line bg-white p-6 md:grid-cols-12 md:p-8"
                style={{ "--s": "#f7f7f4" } as React.CSSProperties}
              >
                <div className="tab">
                  <SiteLink className="go bg-ink text-white" href={s.proof.href} aria-label={`See ${s.proof.name}`}>
                    <GoArrow />
                  </SiteLink>
                </div>
                <div className="flex flex-col gap-3 pr-14 md:col-span-5 md:pr-0">
                  <span className="font-mono text-[13px] text-graphite">Service {i + 1} of 4</span>
                  <h3 className="m-0 text-[28px] leading-[1.1] font-medium tracking-[-0.02em] md:text-[32px]">{s.title}</h3>
                  <p className="m-0 text-base leading-[1.55] text-graphite">{s.body}</p>
                  <SiteLink href={s.proof.href} className="mt-2 self-start text-[15px] font-medium" style={{ color: s.proof.color }}>
                    Proven in {s.proof.name}
                  </SiteLink>
                </div>
                <ul className="m-0 list-none p-0 md:col-span-7 md:pr-14">
                  {s.items.map((it) => (
                    <li key={it} className="flex items-center gap-2.5 border-b border-sand py-2 text-[15px]">
                      <Check size={18} strokeWidth={2.2} aria-hidden="true" style={{ color: s.proof.color }} className="flex-none" />
                      {it}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="px-5 py-12 md:px-8">
        <div className="mx-auto max-w-[1240px]">
          <Reveal>
            <h2 className="m-0 mb-3 text-[34px] leading-[1.05] font-medium tracking-[-0.03em] md:text-5xl">Ways to work together</h2>
            <p className="m-0 mb-9 max-w-[38em] text-lg leading-[1.55] text-graphite">
              Pick the shape that fits your stage. Every option includes weekly demos and full code ownership.
            </p>
          </Reveal>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {plans.map((pl, i) => (
              <Reveal key={pl.name} delay={i * 0.05}>
                <div
                  className={cn(
                    "flex h-full flex-col gap-3 rounded-3xl border p-7",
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
                  <span className="mt-auto pt-4 text-xl font-medium">From [YOUR PRICE]</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-12 md:px-8">
        <div className="mx-auto max-w-[1240px]">
          <h2 className="m-0 mb-3 text-[34px] leading-[1.05] font-medium tracking-[-0.03em] md:text-5xl">Common questions</h2>
          <dl className="m-0 mt-4 border-t border-line">
            {faqs.map(([q, a]) => (
              <Reveal key={q}>
                <div className="grid grid-cols-1 gap-3 border-b border-line py-[22px] md:grid-cols-12 md:gap-6">
                  <dt className="text-[19px] leading-[1.3] font-semibold md:col-span-5">{q}</dt>
                  <dd className="m-0 text-base leading-[1.6] text-graphite md:col-span-7">{a}</dd>
                </div>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      <CtaBand />
      <SiteFooter />
    </main>
  );
}
