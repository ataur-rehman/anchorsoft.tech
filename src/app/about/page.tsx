import type { Metadata } from "next";
import { CtaBand } from "@/components/cta-band";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: "About",
  description: "A senior software team in Pakistan, building for clients in North America, the UK and the Gulf.",
};

const values = [
  { title: "Show, then tell", body: "Every claim on this site links to something you can click, run or read.", color: "#ff5a36" },
  { title: "Small and senior", body: "The people who design and build your product are the people on your calls. No hand-offs.", color: "#4f46e5" },
  { title: "Boring where it matters", body: "Proven tools, typed code, tests and logs, so your product keeps working after launch.", color: "#0f8f84" },
  { title: "Honest numbers", body: "We publish real test results, including the ones that were not perfect.", color: "#1f7a4d" },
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
      <PageHero
        eyebrow="About AnchorSoft Systems"
        title="A senior software team in Pakistan, building for clients in North America, the UK and the Gulf."
        aside="We named ourselves for the job: keep your product steady while it grows. Fewer projects, more care in each one."
      />

      <section className="px-5 pt-20 pb-12 md:px-8 md:pt-24">
        <Reveal className="mx-auto grid max-w-[1240px] grid-cols-1 gap-4 md:grid-cols-12 md:gap-6">
          <span className="text-base text-graphite md:col-span-4">Our story</span>
          <div className="flex flex-col gap-[18px] md:col-span-8">
            <p className="m-0 text-2xl leading-[1.3] tracking-[-0.015em] md:text-[30px]">
              Before we asked anyone to hire us, we built three complete products: an AI sales CRM, a document AI
              workspace and a commerce and delivery platform.
            </p>
            <p className="m-0 max-w-[40em] text-lg leading-[1.6] text-body">
              Each one runs a full business journey end to end, passes written acceptance tests, and is open for you to
              try. That is the standard we bring to client work. [ADD ONE OR TWO LINES ON HOW ANCHORSOFT STARTED]
            </p>
          </div>
        </Reveal>
      </section>

      <section className="px-5 py-12 md:px-8">
        <div className="mx-auto max-w-[1240px]">
          <h2 className="m-0 mb-3 text-[34px] leading-[1.05] font-medium tracking-[-0.03em] md:text-5xl">How we work</h2>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.05}>
                <div className="flex h-full flex-col gap-2.5 rounded-3xl border border-line bg-white p-[26px]">
                  <span className="size-9 rounded-[10px_0_10px_10px]" style={{ background: v.color }} aria-hidden="true" />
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
            <h2 className="m-0 text-[32px] leading-[1.05] font-medium tracking-[-0.03em] md:text-[40px]">
              Where we are, and when we are online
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
