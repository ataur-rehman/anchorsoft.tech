import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { ArchFlow } from "@/components/arch-flow";
import { CtaBand } from "@/components/cta-band";
import { GoArrow } from "@/components/go-arrow";
import { Magnetic } from "@/components/magnetic";
import { ProcessLine } from "@/components/process-line";
import { Reveal } from "@/components/reveal";
import { ScreenGallery } from "@/components/screen-gallery";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SiteLink } from "@/components/site-link";
import { SplitHeadline } from "@/components/split-headline";
import { getProduct, products } from "@/lib/products";
import { productScreens } from "@/lib/screens";
import { stories } from "@/lib/stories";

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProduct((await params).slug);
  if (!p) return {};
  return { title: `${p.name} · ${p.category}`, description: p.tagline };
}

const h2 = "text-[34px] leading-[1.05] font-medium tracking-[-0.03em] md:text-[56px]";

export default async function CaseStudy({ params }: Props) {
  const p = getProduct((await params).slug);
  if (!p) notFound();
  const story = stories.find((s) => s.slug === p.slug)!;
  const gallery = productScreens[p.slug];
  const next = products[(products.findIndex((o) => o.slug === p.slug) + 1) % products.length];
  const times = ["0:00", "0:15", "0:30", "0:45", "1:00", "1:15"];

  return (
    <main>
      {/* Hero */}
      <div className="relative overflow-hidden px-5 pt-5 pb-40 text-white md:px-8 md:pb-56" style={{ background: p.accent }}>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-60"
          style={{ background: "radial-gradient(900px circle at 85% 10%, rgba(255,255,255,0.14), transparent 60%)" }}
        />
        <SiteHeader />
        <div className="relative mx-auto max-w-[1240px]">
          <div className="mt-10 flex gap-2 text-sm text-white/65">
            <SiteLink href="/work" className="no-underline hover:text-white">Work</SiteLink>
            <span aria-hidden="true">/</span>
            <span className="text-white">{p.name}</span>
          </div>
          <div className="mt-8 grid grid-cols-1 items-end gap-8 md:grid-cols-12">
            <div className="flex flex-col gap-5 md:col-span-8">
              <span className="font-mono text-sm text-white/70">{story.kind}</span>
              <SplitHeadline text={p.name} className="text-[72px] leading-[.9] font-medium tracking-[-0.05em] md:text-[136px]" />
              <Reveal delay={0.3}>
                <p className="m-0 max-w-[22em] text-2xl leading-[1.25] md:text-[32px]">{story.what}</p>
              </Reveal>
            </div>
            <Reveal delay={0.45} className="flex flex-col gap-4 md:col-span-4">
              <span className="text-white/75">For {story.forWho.toLowerCase()}</span>
              <span className="flex w-fit items-center gap-2 rounded-full bg-white/12 px-3.5 py-2 font-mono text-sm">
                <span className={p.status === "working" ? "size-2 animate-pulse rounded-full bg-[#4ade80]" : "size-2 rounded-full bg-[#fbbf24]"} />
                {p.status === "working" ? "Working product · live demo link soon" : "Designed · build planned"}
              </span>
              <Magnetic>
                <SiteLink href="/contact" className="inline-block rounded-full bg-coral px-6 py-[15px] font-semibold text-ink no-underline">
                  Build something like this
                </SiteLink>
              </Magnetic>
            </Reveal>
          </div>
        </div>
      </div>

      {/* Product screens, overlapping the hero */}
      <section className="relative -mt-28 px-5 md:-mt-40 md:px-8">
        <Reveal className="mx-auto max-w-[1240px]">
          <ScreenGallery screens={gallery.screens} accent={p.accent === "#0b1220" ? "#10b981" : p.accent} url={gallery.url} />
          <p className="m-0 mt-3 text-sm text-graphite">
            {p.slug === "relay" ? "Screens from the Relay product design. Sample data." : p.status === "designed" ? "Screens from the LedgerLens design, in its midnight and emerald theme. Synthetic data." : "Product screens with sample data."}
          </p>
        </Reveal>
      </section>

      {/* What a business gets */}
      <section className="px-5 py-24 md:px-8 md:py-32">
        <div className="mx-auto max-w-[1240px]">
          <SplitHeadline as="h2" text="What your business gets." className={`mb-12 ${h2}`} />
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {p.outcomes.map((o, i) => (
              <Reveal key={o.title} delay={i * 0.08}>
                <div className="group flex h-full flex-col gap-10 rounded-3xl bg-white p-7 ring-1 ring-line transition-transform duration-300 hover:-translate-y-1.5">
                  <span className="grid size-12 place-items-center rounded-2xl text-white transition-transform duration-500 group-hover:rotate-[-8deg]" style={{ background: p.accent }}>
                    <Check size={22} aria-hidden="true" />
                  </span>
                  <div className="flex flex-col gap-2">
                    <b className="text-2xl leading-tight font-semibold tracking-[-0.02em]">{o.title}</b>
                    <span className="text-base leading-normal text-graphite">{o.body}</span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* The journey */}
      <section className="bg-night px-5 py-24 text-white md:px-8 md:py-32">
        <div className="mx-auto max-w-[1240px]">
          <SplitHeadline as="h2" text="One job, start to finish." className={`mb-4 ${h2}`} />
          <p className="m-0 mb-14 text-lg text-mist">The full journey the demo walks through, in 90 seconds.</p>
          <ProcessLine steps={p.story.map((title, i) => ({ when: times[i], title }))} color="#ff5a36" cols="md:grid-cols-6" dark />
        </div>
      </section>

      {/* How it is built */}
      <section className="px-5 py-24 md:px-8 md:py-32">
        <div className="mx-auto max-w-[1240px]">
          <SplitHeadline as="h2" text="How it is built." className={`mb-3 ${h2}`} />
          <p className="m-0 mb-10 font-mono text-sm text-graphite">{p.stack}</p>
          <div className="rounded-[28px] bg-night p-6 text-white md:p-10">
            <ArchFlow parts={p.architecture} />
          </div>
          <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-12">
            <h3 className="m-0 text-2xl font-semibold tracking-[-0.02em] md:col-span-4">Checks it has to pass</h3>
            <ul className="m-0 grid list-none grid-cols-1 gap-x-8 p-0 sm:grid-cols-2 md:col-span-8">
              {p.tests.map((t, i) => (
                <li key={t}>
                  <Reveal delay={i * 0.04} className="border-b border-line py-3.5 text-base">
                    {t}
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Next product */}
      <section className="px-5 pb-16 md:px-8">
        <SiteLink
          href={`/work/${next.slug}`}
          className="cut spot group mx-auto flex max-w-[1240px] flex-col gap-3 p-8 text-white no-underline md:p-12"
          style={{ "--s": "#f7f7f4", background: next.accent } as React.CSSProperties}
        >
          <div className="tab">
            <span className="go bg-ink text-white" aria-hidden="true"><GoArrow /></span>
          </div>
          <span className="font-mono text-sm text-white/70">Next product</span>
          <b className="text-[48px] leading-none font-medium tracking-[-0.04em] transition-transform duration-300 group-hover:translate-x-2 md:text-[88px]">{next.name}</b>
          <span className="text-lg text-white/80">{stories.find((s) => s.slug === next.slug)!.what}</span>
        </SiteLink>
      </section>

      <CtaBand title={`Want something like ${p.name}? Let\u2019s talk.`} />
      <SiteFooter />
    </main>
  );
}
