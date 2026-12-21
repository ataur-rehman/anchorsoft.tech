import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { ArchFlow } from "@/components/arch-flow";
import { CtaBand } from "@/components/cta-band";
import { DemoPanel } from "@/components/demo-panels";
import { GoArrow } from "@/components/go-arrow";
import { Reveal } from "@/components/reveal";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SiteLink } from "@/components/site-link";
import { getProduct, products } from "@/lib/products";

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProduct((await params).slug);
  if (!p) return {};
  return { title: `${p.name} case study`, description: p.tagline };
}

const H2 = ({ children }: { children: React.ReactNode }) => (
  <h2 className="m-0 mb-3 max-w-[15em] text-[34px] leading-[1.05] font-medium tracking-[-0.03em] md:text-5xl">
    {children}
  </h2>
);

const Lede = ({ children }: { children: React.ReactNode }) => (
  <p className="m-0 mb-9 max-w-[38em] text-lg leading-[1.55] text-graphite">{children}</p>
);

export default async function CaseStudy({ params }: Props) {
  const p = getProduct((await params).slug);
  if (!p) notFound();
  const others = products.filter((o) => o.slug !== p.slug);
  const times = ["0:00", "0:15", "0:30", "0:45", "1:00", "1:15"];

  return (
    <main>
      <div className="bg-night px-5 pt-5 md:px-8">
        <SiteHeader />
      </div>

      {/* Hero */}
      <div className="bg-night px-5 pt-6 text-white md:px-8">
        <div className="mx-auto max-w-[1240px]">
          <div className="flex gap-2 text-sm text-muted">
            <SiteLink href="/#work" className="no-underline hover:text-white">Work</SiteLink>
            <span aria-hidden="true">/</span>
            <span className="text-white">{p.name}</span>
          </div>
          <div className="mt-10 grid grid-cols-1 items-end gap-8 md:grid-cols-12 md:gap-4">
            <Reveal className="flex flex-col gap-[18px] md:col-span-7">
              <span className="flex items-center gap-2.5 text-base text-mist">
                <span className="size-3 rounded shadow-[0_0_0_1px_#ffffff40]" style={{ background: p.accent }} />
                {p.kicker}
              </span>
              <h1 className="m-0 text-[60px] leading-[.95] font-medium tracking-[-0.04em] md:text-[84px]">{p.name}</h1>
              <p className="m-0 max-w-[22em] text-xl leading-[1.3] text-cloud md:text-2xl">{p.tagline}</p>
            </Reveal>
            <Reveal delay={0.06} className="flex flex-col gap-5 md:col-span-5">
              <dl className="m-0 font-mono text-sm leading-[2.3] text-muted">
                {[
                  ["for", p.audience, "text-white text-right"],
                  ["timeline", "[WEEKS] weeks", "text-white"],
                  ["status", "demo in build", "text-coral-soft"],
                ].map(([k, v, c]) => (
                  <div key={k} className="flex justify-between gap-3 border-b border-dashed border-edge">
                    <dt>{k}</dt>
                    <dd className={`m-0 ${c}`}>{v}</dd>
                  </div>
                ))}
              </dl>
              <div className="flex flex-wrap gap-3">
                <SiteLink href="#demo" className="rounded-full bg-coral px-6 py-[15px] font-semibold text-ink no-underline transition-transform duration-150 hover:-translate-y-px">
                  Open live demo
                </SiteLink>
                <SiteLink href="#story" className="rounded-full border border-edge px-6 py-[15px] font-medium text-white no-underline transition-colors duration-150 hover:border-mist">
                  Watch the 90-second demo
                </SiteLink>
              </div>
            </Reveal>
          </div>
          <Reveal delay={0.12}>
            <div
              id="demo"
              className="cut mt-14 box-border p-4 text-ink md:h-[440px] md:p-7"
              style={{ "--s": "#0f1012", background: p.accentSoft, borderRadius: "28px 0 0 0" } as React.CSSProperties}
            >
              <div className="tab">
                <span className="go text-white" style={{ background: p.accent }} aria-hidden="true">
                  <GoArrow />
                </span>
              </div>
              <div className="h-full pt-14 md:pt-0 md:pr-16">
                <DemoPanel slug={p.slug} />
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Problem and build */}
      <section className="px-5 pt-20 pb-12 md:px-8 md:pt-24">
        <Reveal className="mx-auto grid max-w-[1240px] grid-cols-1 gap-4 md:grid-cols-12 md:gap-6">
          <span className="text-base text-graphite md:col-span-4">The problem</span>
          <p className="m-0 text-2xl leading-[1.3] tracking-[-0.015em] md:col-span-8 md:text-[30px]">{p.problem}</p>
          <span className="mt-8 text-base text-graphite md:col-span-4">What we built</span>
          <p className="m-0 max-w-[40em] text-[19px] leading-[1.6] text-body md:col-span-8 md:mt-8">{p.built}</p>
        </Reveal>
      </section>

      {/* Story */}
      <section id="story" className="px-5 py-12 md:px-8">
        <div className="mx-auto max-w-[1240px]">
          <Reveal>
            <H2>The 90-second demo story</H2>
            <Lede>One complete business journey, start to finish. This is exactly what the live demo walks through.</Lede>
          </Reveal>
          <ol className="m-0 grid list-none grid-cols-2 gap-3 p-0 md:grid-cols-3 lg:grid-cols-6">
            {p.story.map((s, i) => (
              <li key={s}>
                <Reveal delay={i * 0.04} className="h-full">
                  <div className="flex h-full min-h-[140px] flex-col gap-2.5 rounded-[20px] border border-line bg-white p-[18px]">
                    <span className="font-mono text-[13px]" style={{ color: p.accentText }}>{times[i]}</span>
                    <b className="text-[17px] leading-[1.3] font-semibold">{s}</b>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Screens */}
      <section className="px-5 py-12 md:px-8">
        <div className="mx-auto max-w-[1240px]">
          <Reveal><H2>Key screens</H2></Reveal>
          <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-2">
            {p.screens.map((s, i) => (
              <Reveal key={s} delay={(i % 2) * 0.05}>
                <figure className="m-0 flex flex-col gap-2.5">
                  {/* Replace with a real screenshot once the demo passes its gate */}
                  <div
                    className="grid aspect-[16/10] w-full place-items-center rounded-[20px] text-sm text-body"
                    style={{ background: p.accentSoft }}
                  >
                    Screenshot
                  </div>
                  <figcaption className="text-[15px] text-body">{s}</figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Architecture */}
      <section className="px-5 py-12 md:px-8">
        <div className="mx-auto max-w-[1240px] rounded-[28px] bg-night p-7 text-white md:p-12">
          <h2 className="m-0 mb-2.5 text-[32px] leading-[1.05] font-medium tracking-[-0.03em] md:text-[40px]">How it is built</h2>
          <p className="m-0 mb-8 font-mono text-sm text-muted">{p.stack}</p>
          <ArchFlow parts={p.architecture} />
          <p className="m-0 mt-6 text-sm text-muted">Each part lights up in turn as you scroll, the way a request moves through the system.</p>
        </div>
      </section>

      {/* Acceptance test */}
      <section className="px-5 py-12 md:px-8">
        <div className="mx-auto grid max-w-[1240px] grid-cols-1 gap-6 md:grid-cols-12">
          <Reveal className="md:col-span-5">
            <H2>Acceptance test</H2>
            <Lede>The checks this product must pass before we call it done. Real results replace each label once the test has run.</Lede>
          </Reveal>
          <ul className="m-0 list-none p-0 md:col-span-7">
            {p.tests.map((t) => (
              <li key={t} className="flex items-center gap-3 border-b border-line py-3.5 text-base">
                <span
                  className="grid size-7 flex-none place-items-center rounded-[9px]"
                  style={{ background: p.accentSoft, color: p.accentText }}
                >
                  <Check size={18} strokeWidth={2.2} aria-hidden="true" />
                </span>
                <span className="flex-1">{t}</span>
                <span className="rounded-full bg-pending-soft px-2.5 py-1 font-mono text-[13px] text-pending">pending</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Next */}
      <section className="px-5 pt-8 pb-12 md:px-8">
        <div className="mx-auto grid max-w-[1240px] grid-cols-1 gap-4 border-t border-line pt-10 md:grid-cols-12 md:gap-6">
          <span className="text-base text-graphite md:col-span-4">What we would build next</span>
          <p className="m-0 text-[22px] leading-[1.4] md:col-span-8">{p.next}</p>
        </div>
      </section>

      {/* More work */}
      <section className="px-5 pt-6 pb-12 md:px-8">
        <div className="mx-auto max-w-[1240px]">
          <span className="text-base text-graphite">More work</span>
          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
            {others.map((o) => (
              <SiteLink
                key={o.slug}
                href={`/work/${o.slug}`}
                className="cut flex min-h-[150px] flex-col gap-1.5 p-6 text-white no-underline"
                style={{ "--s": "#f7f7f4", background: o.accent } as React.CSSProperties}
              >
                <div className="tab">
                  <span className="go bg-ink text-white" aria-hidden="true"><GoArrow /></span>
                </div>
                <span className="text-sm opacity-80">{o.kicker}</span>
                <b className="text-[28px] font-medium tracking-[-0.02em]">{o.name}</b>
              </SiteLink>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title={`Want something like ${p.name}? Let\u2019s talk for 30 minutes.`} />
      <SiteFooter />
    </main>
  );
}
