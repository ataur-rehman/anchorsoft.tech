import { CtaBand } from "@/components/cta-band";
import { GoArrow } from "@/components/go-arrow";
import { HeroBoard } from "@/components/hero-board";
import { Reveal } from "@/components/reveal";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SiteLink } from "@/components/site-link";
import { TimezoneBar } from "@/components/timezone-bar";
import { WorkGrid } from "@/components/work-grid";
import { cn } from "@/lib/utils";

const services = [
  { title: "AI agents and automation", body: "Qualification, follow-ups and workflows with human approval.", proof: "Relay", color: "text-relay" },
  { title: "Document AI and search", body: "OCR, extraction, review queues and cited answers.", proof: "LedgerLens", color: "text-teal-ink" },
  { title: "CRMs and internal tools", body: "Dashboards, pipelines, roles and audit trails.", proof: "Relay", color: "text-relay" },
  { title: "Commerce and mobile", body: "Storefronts, admin, rider apps and live tracking.", proof: "MarketFlow", color: "text-market" },
];

const steps = [
  { when: "Week 0", title: "Discovery call", body: "Goals, risks and a written scope." },
  { when: "Week 1", title: "Clickable design", body: "Key screens you can test." },
  { when: "Weeks 2+", title: "Weekly demos", body: "Working software every Friday." },
  { when: "Before launch", title: "Acceptance tests", body: "Agreed checks, run in front of you." },
  { when: "Handover", title: "You own it", body: "Code, docs and a recorded walkthrough." },
];

const notes = [
  { product: "LedgerLens", title: "How every answer cites its source page" },
  { product: "MarketFlow", title: "Stopping overselling when two orders race" },
  { product: "Relay", title: "Retrying a failed email provider safely" },
];

const proof = [
  ["stack", "Next.js · FastAPI · Postgres"],
  ["acceptance test", "end-to-end lead flow"],
  ["failure drill", "provider retry"],
];

export default function Home() {
  return (
    <main>
      {/* Hero */}
      <div className="bg-night px-5 pt-5 pb-14 text-[#ececea] md:px-8 md:pb-[72px]">
        <SiteHeader />

        <div className="mx-auto mt-14 grid max-w-[1240px] grid-cols-1 items-end gap-6 md:mt-[72px] md:grid-cols-12 md:gap-4">
          <Reveal className="md:col-span-7">
            <p className="m-0 mb-5 text-base text-muted">
              Senior product team for AI, CRM, document and commerce software
            </p>
            <h1 className="m-0 text-[44px] leading-none font-medium tracking-[-0.035em] text-white sm:text-[58px] lg:text-[76px]">
              Production software you can click before you sign.
            </h1>
          </Reveal>
          <Reveal delay={0.06} className="flex flex-col gap-6 md:col-span-5">
            <p className="m-0 text-lg leading-[1.55] text-mist">
              We design and build AI-powered products end to end. Every project below is a working demo you can open,
              with its code quality and tests on show.
            </p>
            <div className="flex flex-wrap gap-3">
              <SiteLink href="/contact" className="rounded-full bg-coral px-6 py-[15px] font-semibold text-ink no-underline transition-transform duration-150 hover:-translate-y-px">
                Book a 30-minute call
              </SiteLink>
              <SiteLink href="#work" className="rounded-full border border-edge px-6 py-[15px] font-medium text-white no-underline transition-colors duration-150 hover:border-mist">
                See the work
              </SiteLink>
            </div>
          </Reveal>
        </div>

        <div className="mx-auto mt-14 grid max-w-[1240px] grid-cols-1 gap-4 md:grid-cols-12">
          <Reveal delay={0.1} className="md:col-span-8">
            <div
              className="cut flex min-h-[400px] flex-col gap-[18px] bg-paper p-5 text-ink md:p-7"
              style={{ "--s": "#0f1012" } as React.CSSProperties}
            >
              <div className="tab">
                <SiteLink className="go bg-relay text-white" href="/work/relay" aria-label="Open Relay case study">
                  <GoArrow />
                </SiteLink>
              </div>
              <div className="flex items-center gap-3 pr-[72px]">
                <span className="size-2.5 rounded-full bg-relay" />
                <span className="font-semibold">Relay</span>
                <span className="text-graphite">Sales pipeline · live demo slice</span>
              </div>
              <HeroBoard />
            </div>
          </Reveal>
          <Reveal delay={0.16} className="md:col-span-4">
            <div className="flex h-full flex-col justify-between gap-5 rounded-3xl bg-char p-6">
              <span className="text-[15px] text-muted">Engineering proof, per project</span>
              <div className="font-mono text-sm leading-[2.3] text-muted">
                {proof.map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-3 border-b border-dashed border-edge">
                    <span>{k}</span>
                    <span className="text-right text-white">{v}</span>
                  </div>
                ))}
                <div className="flex justify-between gap-3 border-b border-dashed border-edge">
                  <span>demo</span>
                  <span className="text-coral-soft">live after gate</span>
                </div>
              </div>
              <div className="flex items-baseline gap-3">
                <span className="text-[64px] leading-none font-medium tracking-[-0.04em] text-white">3</span>
                <span className="text-[15px] text-mist">
                  working products,
                  <br />
                  90-second demo each
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Work */}
      <section id="work" className="px-5 pt-20 pb-12 md:px-8 md:pt-24">
        <div className="mx-auto max-w-[1240px]">
          <WorkGrid />
        </div>
      </section>

      {/* Services */}
      <section id="services" className="px-5 py-12 md:px-8">
        <div className="mx-auto grid max-w-[1240px] grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.04}>
              <SiteLink
                href="/services"
                className="group flex h-full flex-col gap-2.5 rounded-3xl border border-line bg-white p-6 no-underline transition-[border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-stone"
              >
                <span className="text-xl font-semibold">{s.title}</span>
                <span className="text-[15px] leading-normal text-graphite">{s.body}</span>
                <span className={cn("mt-auto pt-3 text-sm font-medium", s.color)}>Proven in {s.proof}</span>
              </SiteLink>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Process */}
      <section id="process" className="px-5 py-16 md:px-8 md:py-[72px]">
        <div className="mx-auto max-w-[1240px]">
          <Reveal>
            <h2 className="m-0 mb-3 max-w-[15em] text-[34px] leading-[1.05] font-medium tracking-[-0.03em] md:text-5xl">
              Working across time zones, without the guesswork.
            </h2>
            <p className="m-0 mb-10 max-w-[36em] text-lg text-graphite">
              A weekly demo, a shared board and a fixed overlap window. You always know what shipped and what is next.
            </p>
          </Reveal>
          <ol className="m-0 grid list-none grid-cols-1 items-start gap-3 p-0 sm:grid-cols-2 lg:grid-cols-5">
            {steps.map((s, i) => {
              const first = i === 0;
              const last = i === steps.length - 1;
              return (
                <li key={s.title} className={cn(["lg:mt-0", "lg:mt-9", "lg:mt-[72px]", "lg:mt-[108px]", "lg:mt-36"][i])}>
                  <Reveal delay={i * 0.05}>
                    <div
                      className={cn(
                        "flex min-h-[170px] flex-col gap-2 rounded-[20px] p-5",
                        first ? "bg-ink text-white" : last ? "bg-coral text-ink" : "border border-line bg-white",
                      )}
                    >
                      <span className={cn("font-mono text-sm", first ? "text-coral-soft" : last ? "" : "text-rust")}>
                        {s.when}
                      </span>
                      <b className="text-lg font-semibold">{s.title}</b>
                      <span className={cn("text-sm", first ? "text-mist" : last ? "" : "text-graphite")}>{s.body}</span>
                    </div>
                  </Reveal>
                </li>
              );
            })}
          </ol>
          <Reveal className="mt-10">
            <TimezoneBar />
          </Reveal>
        </div>
      </section>

      {/* Engineering notes */}
      <section id="notes" className="px-5 pb-20 md:px-8 md:pb-24">
        <div className="mx-auto grid max-w-[1240px] grid-cols-1 gap-8 md:grid-cols-3 md:gap-4">
          {notes.map((n, i) => (
            <Reveal key={n.title} delay={i * 0.05}>
              <div className="flex flex-col gap-2 border-t-2 border-ink pt-[18px]">
                <span className="font-mono text-[13px] text-graphite">Engineering note · {n.product}</span>
                <b className="text-xl leading-tight font-semibold">{n.title}</b>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <div id="contact">
        <CtaBand title={"Have a product to build? Let\u2019s talk for 30 minutes."} />
      </div>
      <SiteFooter />
    </main>
  );
}
