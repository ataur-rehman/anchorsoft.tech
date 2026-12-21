import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { ArchFlow } from "@/components/arch-flow";
import { CtaBand } from "@/components/cta-band";
import { LiveVisual } from "@/components/live-visuals";
import { Magnetic } from "@/components/magnetic";
import { ProcessLine } from "@/components/process-line";
import { ScrollText } from "@/components/scroll-text";
import { SplitHeadline } from "@/components/split-headline";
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

export default async function CaseStudy({ params }: Props) {
  const p = getProduct((await params).slug);
  if (!p) notFound();
  const others = products.filter((o) => o.slug !== p.slug);
  const times = ["0:00", "0:15", "0:30", "0:45", "1:00", "1:15"];

  return (
    <main>
      {/* Hero */}
      <div className="bg-night px-5 pt-5 pb-16 text-white md:px-8 md:pb-20">
        <SiteHeader />
        <div className="mx-auto max-w-[1240px]">
          <div className="mt-10 flex gap-2 text-sm text-muted">
            <SiteLink href="/#work" className="no-underline hover:text-white">Work</SiteLink>
            <span aria-hidden="true">/</span>
            <span className="text-white">{p.category}</span>
          </div>
          <div className="mt-6 grid grid-cols-1 items-end gap-8 md:grid-cols-12 md:gap-4">
            <div className="md:col-span-7">
              <SplitHeadline
                text={p.name}
                className="text-[72px] leading-[.9] font-medium tracking-[-0.05em] md:text-[132px]"
              />
            </div>
            <Reveal delay={0.3} className="flex flex-col gap-6 md:col-span-5">
              <p className="m-0 max-w-[22em] text-xl leading-[1.35] text-cloud">{p.tagline}</p>
              <div className="flex flex-wrap items-center gap-3">
                <Magnetic>
                  <SiteLink href="/contact" className="inline-block rounded-full bg-coral px-6 py-[15px] font-semibold text-ink no-underline">
                    Build one like this
                  </SiteLink>
                </Magnetic>
                <span className="flex items-center gap-2 font-mono text-sm text-coral-soft">
                  <span className="size-1.5 animate-pulse rounded-full bg-coral" />
                  demo in build
                </span>
              </div>
            </Reveal>
          </div>
          <Reveal delay={0.45}>
            <div
              id="demo"
              className="cut spot mt-12 box-border p-5 md:p-8"
              style={{ "--s": "#0f1012", background: p.accent } as React.CSSProperties}
            >
              <div className="tab">
                <span className="go bg-paper text-ink" aria-hidden="true">
                  <GoArrow />
                </span>
              </div>
              <div className="mb-5 flex items-center gap-3 pr-[72px] font-mono text-sm text-white/70">
                <span className="size-2 rounded-full bg-coral" />
                live loop<span className="hidden sm:inline"> · {p.audience}</span>
              </div>
              <div className="h-[320px] md:h-[400px]">
                <LiveVisual slug={p.slug} dark />
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Problem */}
      <section className="px-5 pt-24 pb-16 md:px-8 md:pt-32">
        <div className="mx-auto grid max-w-[1240px] grid-cols-1 gap-6 md:grid-cols-12">
          <span className="font-mono text-sm text-graphite md:col-span-3">the problem</span>
          <ScrollText
            text={p.problem}
            className="text-[28px] leading-[1.2] font-medium tracking-[-0.025em] md:col-span-9 md:text-[44px]"
          />
          <span className="mt-12 font-mono text-sm text-graphite md:col-span-3">what we built</span>
          <Reveal className="md:col-span-9 md:mt-12">
            <p className="m-0 max-w-[36em] text-lg leading-[1.6] text-body">{p.built}</p>
          </Reveal>
        </div>
      </section>

      {/* Story */}
      <section id="story" className="px-5 py-16 md:px-8 md:py-24">
        <div className="mx-auto max-w-[1240px]">
          <SplitHeadline as="h2" text="The 90-second story." className="mb-14 text-[34px] leading-[1.05] font-medium tracking-[-0.03em] md:text-[56px]" />
          <ProcessLine
            steps={p.story.map((title, i) => ({ when: times[i], title }))}
            color={p.accent}
            cols="md:grid-cols-6"
          />
        </div>
      </section>

      {/* Architecture */}
      <section className="px-5 py-12 md:px-8">
        <div className="mx-auto max-w-[1240px] rounded-[28px] bg-night p-7 text-white md:p-12">
          <SplitHeadline as="h2" text="How it is built." className="mb-2.5 text-[32px] leading-[1.05] font-medium tracking-[-0.03em] md:text-[48px]" />
          <p className="m-0 mb-10 font-mono text-sm text-muted">{p.stack}</p>
          <ArchFlow parts={p.architecture} />
        </div>
      </section>

      {/* Acceptance test */}
      <section className="px-5 py-16 md:px-8 md:py-24">
        <div className="mx-auto grid max-w-[1240px] grid-cols-1 gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <SplitHeadline as="h2" text="Done means tested." className="text-[34px] leading-[1.05] font-medium tracking-[-0.03em] md:text-[56px]" />
          </div>
          <ul className="m-0 list-none p-0 md:col-span-7">
            {p.tests.map((t, i) => (
              <li key={t}>
                <Reveal delay={i * 0.05} className="flex items-center gap-3 border-b border-line py-4 text-base">
                  <span
                    className="grid size-7 flex-none place-items-center rounded-[9px]"
                    style={{ background: p.accentSoft, color: p.accentText }}
                  >
                    <Check size={18} strokeWidth={2.2} aria-hidden="true" />
                  </span>
                  <span className="flex-1">{t}</span>
                  <span className="rounded-full bg-pending-soft px-2.5 py-1 font-mono text-[13px] text-pending">pending</span>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* More work */}
      <section className="px-5 pb-12 md:px-8">
        <div className="mx-auto max-w-[1240px]">
          <span className="font-mono text-sm text-graphite">next up</span>
          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
            {others.map((o) => (
              <SiteLink
                key={o.slug}
                href={`/work/${o.slug}`}
                className="cut spot group flex min-h-[180px] flex-col justify-end gap-1.5 p-7 text-white no-underline"
                style={{ "--s": "#f7f7f4", background: o.accent } as React.CSSProperties}
              >
                <div className="tab">
                  <span className="go bg-ink text-white" aria-hidden="true"><GoArrow /></span>
                </div>
                <span className="text-sm opacity-80">{o.category}</span>
                <b className="text-[40px] leading-none font-medium tracking-[-0.03em] transition-transform duration-300 group-hover:translate-x-1.5">{o.name}</b>
              </SiteLink>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title={`Want something like ${p.name}? Let\u2019s talk.`} />
      <SiteFooter />
    </main>
  );
}
