import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArchFlow } from "@/components/arch-flow";
import { CtaBand } from "@/components/cta-band";
import { NotchArrow } from "@/components/notch-action";
import { OutcomeVisual } from "@/components/outcome-visuals";
import { ProcessLine } from "@/components/process-line";
import { Reveal } from "@/components/reveal";
import { ScreenGallery } from "@/components/screen-gallery";
import { SiteFooter } from "@/components/site-footer";
import { FrameHero } from "@/components/frame-hero";
import { palettes } from "@/lib/palettes";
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
      <FrameHero
        crumbs={[{ label: "Work", href: "/work" }, { label: p.name }]}
        word={p.name}
        line={story.what}
        palette={palettes[p.slug as keyof typeof palettes]}
        tint={palettes[p.slug as keyof typeof palettes][3]}
        seed={p.slug.length}
        actions={[
          { label: "Screens", href: "#screens", down: true, bg: p.slug === "ledgerlens" ? "#10b981" : p.accent, fg: p.slug === "ledgerlens" ? "#03140e" : "#ffffff" },
          { label: "Build one", href: "/contact", bg: p.accentSoft, fg: p.accentText },
        ]}
      />

      {/* Facts */}
      <section className="px-5 pt-10 md:px-8 md:pt-14">
        <dl className="mx-auto m-0 grid max-w-[1240px] grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="flex flex-col gap-1 rounded-[20px] bg-white px-5 py-4">
            <dt className="text-sm text-graphite">What it is</dt>
            <dd className="m-0 text-[17px] font-medium">{story.kind}</dd>
          </div>
          <div className="flex flex-col gap-1 rounded-[20px] bg-white px-5 py-4">
            <dt className="text-sm text-graphite">Built for</dt>
            <dd className="m-0 text-[17px] font-medium">{story.forWho}</dd>
          </div>
          <div className="flex flex-col gap-1 rounded-[20px] bg-white px-5 py-4">
            <dt className="text-sm text-graphite">Status</dt>
            <dd className="m-0 flex items-center gap-2 text-[17px] font-medium">
              <span className={p.status === "working" ? "size-2 rounded-full bg-[#22c55e]" : "size-2 rounded-full bg-[#f59e0b]"} />
              {p.status === "working" ? "Working. Live demo link soon." : "Designed. Build planned."}
            </dd>
          </div>
        </dl>
      </section>

      {/* Product screens */}
      <section id="screens" className="relative scroll-mt-24 px-5 pt-6 md:px-8">
        <Reveal className="mx-auto max-w-[1240px]">
          <ScreenGallery screens={gallery.screens} accent={p.accent === "#0b1220" ? "#10b981" : p.accent} url={gallery.url} />
          <p className="m-0 mt-3 text-sm text-graphite">
            {p.slug === "relay" ? "Screens from the Relay product design. Sample data." : p.status === "designed" ? "Screens from the LedgerLens design, in its midnight and emerald theme. Synthetic data." : "Product screens with sample data."}
          </p>
        </Reveal>
      </section>

      {/* What a business gets */}
      <section className="px-5 py-16 md:px-8 md:py-32">
        <div className="mx-auto max-w-[1240px]">
          <SplitHeadline as="h2" text="What your business gets." className={`mb-12 ${h2}`} />
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {p.outcomes.map((o, i) => (
              <Reveal key={o.title} delay={i * 0.08}>
                <div className="group flex h-full flex-col gap-6 rounded-3xl bg-white p-3 ring-1 ring-line transition-transform duration-300 hover:-translate-y-1.5">
                  <div
                    className="relative h-[220px] overflow-hidden rounded-[18px]"
                    style={{ background: p.slug === "ledgerlens" ? "radial-gradient(120% 90% at 100% 0%, #0f3b2e 0%, #0b1220 60%)" : p.accent }}
                  >
                    <OutcomeVisual slug={p.slug} index={i} />
                  </div>
                  <div className="flex flex-col gap-2 px-4 pb-5">
                    <span className="font-mono text-xs" style={{ color: p.accentText }}>0{i + 1}</span>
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
      <section className="px-[var(--gut)]">
        <div className="rounded-[28px] bg-[#232427] px-5 py-14 text-white md:rounded-[36px] md:px-8 md:py-28">
        <div className="mx-auto max-w-[1240px]">
          <SplitHeadline as="h2" text="One job, start to finish." className={`mb-4 ${h2}`} />
          <p className="m-0 mb-14 text-lg text-mist">The full journey the demo walks through, in 90 seconds.</p>
          <ProcessLine steps={p.story.map((title, i) => ({ when: times[i], title }))} color="#ff5a36" cols="md:grid-cols-6" dark />
        </div>
        </div>
      </section>

      {/* How it is built */}
      <section className="px-5 py-16 md:px-8 md:py-32">
        <div className="mx-auto max-w-[1240px]">
          <SplitHeadline as="h2" text="How it is built." className={`mb-3 ${h2}`} />
          <p className="m-0 mb-10 font-mono text-sm text-graphite">{p.stack}</p>
          <div className="rounded-[28px] bg-[#1a1b1e] p-6 text-white md:p-10">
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
          className="group relative mx-auto flex max-w-[1240px] flex-col gap-3 overflow-hidden rounded-[28px] p-8 pb-24 text-white no-underline md:rounded-[36px] md:p-12 md:pb-12"
          style={{ background: next.accent }}
        >
          <span className="font-mono text-sm text-white/70">Next product</span>
          <b className="text-[48px] leading-none font-medium tracking-[-0.04em] transition-transform duration-300 group-hover:translate-x-2 md:text-[88px]">{next.name}</b>
          <span className="max-w-[24em] text-lg text-white/80">{stories.find((s) => s.slug === next.slug)!.what}</span>
          <NotchArrow label="Open it" tone="light" />
        </SiteLink>
      </section>

      <CtaBand title={`Want something like ${p.name}?`} />
      <SiteFooter />
    </main>
  );
}
