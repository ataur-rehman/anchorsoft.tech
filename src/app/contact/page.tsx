import type { Metadata } from "next";
import { palettes } from "@/lib/palettes";
import { ContactForm } from "@/components/contact-form";
import { FrameHero } from "@/components/frame-hero";
import { Reveal } from "@/components/reveal";
import { SiteFooter } from "@/components/site-footer";
import { SplitHeadline } from "@/components/split-headline";
import { overlapNote } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Tell us what you want to build. We reply within one working day.",
};

const steps = [
  { t: "Reply in one working day", b: "From an engineer, not a sales team.", bg: "#c9c6f6", fg: "#2b2596" },
  { t: "A 30-minute call", b: "Your goals, the risks and a rough timeline.", bg: "#bfeedd", fg: "#064e3b" },
  { t: "A written plan in 3 days", b: "Scope, milestones and a fixed price.", bg: "#f6c7ae", fg: "#7a2410" },
];

export default function ContactPage() {
  return (
    <main>
      <FrameHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
        word="Get in touch"
        palette={palettes.contact}
        tint="#ffe0cf"
        seed={6}
        actions={[
          { label: "Write to us", href: "#form", down: true, bg: "#232427", fg: "#ffffff" },
          { label: "Next steps", href: "#next", down: true, bg: "#ecebe1", fg: "#111214" },
        ]}
      />

      <section id="form" className="scroll-mt-24 px-5 pt-20 md:px-8 md:pt-28">
        <div className="mx-auto flex max-w-[860px] flex-col items-center gap-10">
          <SplitHeadline
            as="h2"
            text="Tell us what you want to build. We read every message."
            className="text-center text-[34px] leading-[1.05] font-medium tracking-[-0.03em] md:text-[52px]"
          />
          <Reveal className="w-full">
            <div className="rounded-[28px] bg-[#ecebe1] p-6 md:p-10">
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </section>

      <section id="next" className="scroll-mt-24 px-5 py-20 md:px-8 md:py-28">
        <div className="mx-auto grid max-w-[1240px] grid-cols-1 gap-3 md:grid-cols-3">
          {steps.map((s, i) => (
            <Reveal key={s.t} delay={i * 0.06}>
              <div className="flex h-full min-h-[220px] flex-col justify-between gap-8 rounded-[26px] p-6 md:p-7" style={{ background: s.bg, color: s.fg }}>
                <span className="grid size-11 place-items-center rounded-full border border-current font-mono text-sm">0{i + 1}</span>
                <div className="flex flex-col gap-1.5">
                  <b className="text-[24px] leading-tight font-semibold tracking-[-0.02em]">{s.t}</b>
                  <span className="text-[16px] opacity-85">{s.b}</span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="mx-auto mt-6 max-w-[1240px] font-mono text-sm text-graphite">Pakistan · UTC+5 · {overlapNote}</p>
      </section>

      <SiteFooter />
    </main>
  );
}
