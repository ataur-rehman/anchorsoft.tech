import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { Reveal } from "@/components/reveal";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Tell us what you want to build. We reply within one working day.",
};

const steps = [
  ["We reply within one working day", "From a real engineer, not an autoresponder."],
  ["30-minute call", "Your goals, risks and timeline. No slides."],
  ["Written plan in 3 days", "Scope, approach, timeline and a fixed price or monthly rate."],
];

export default function ContactPage() {
  return (
    <main>
      <div className="bg-night px-5 pt-5 pb-20 text-white md:px-8 md:pb-24">
        <SiteHeader />
        <div className="mx-auto mt-14 grid max-w-[1240px] grid-cols-1 items-start gap-12 md:mt-16 md:grid-cols-12 md:gap-6">
          <Reveal className="flex flex-col gap-7 md:col-span-5">
            <span className="text-base text-muted">Contact</span>
            <h1 className="m-0 text-[44px] leading-none font-medium tracking-[-0.035em] md:text-[64px]">
              Tell us what you want to build.
            </h1>
            <p className="m-0 text-lg leading-[1.55] text-mist">
              Book a call straight away, or send a few lines and we will come back with questions.
            </p>
            <ol className="m-0 mt-2 flex list-none flex-col gap-5 p-0">
              {steps.map(([t, b], i) => (
                <li key={t} className="flex gap-3.5">
                  <span className="grid size-8 flex-none place-items-center rounded-[10px] bg-coral font-mono text-sm font-medium text-ink">
                    {i + 1}
                  </span>
                  <div>
                    <b className="text-[17px] font-semibold">{t}</b>
                    <br />
                    <span className="text-[15px] text-muted">{b}</span>
                  </div>
                </li>
              ))}
            </ol>
            <div className="flex flex-col gap-2 border-t border-edge pt-5 text-[15px] text-mist">
              <span className="font-mono text-base text-white">{site.contact.email}</span>
              <span>{site.contact.phone}</span>
              <span>Pakistan · PKT, UTC+5 · {site.contact.hours}</span>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="md:col-span-6 md:col-start-7">
            <div
              className="cut flex flex-col gap-5 bg-paper p-6 text-ink md:p-8"
              style={{ "--s": "#0f1012" } as React.CSSProperties}
            >
              <div className="tab !w-[190px] !pr-2.5 !pb-2.5 md:!w-[230px]">
                <a
                  href="#form"
                  className="grid h-[52px] flex-1 place-items-center rounded-2xl bg-coral font-semibold text-ink no-underline transition-transform duration-150 hover:-translate-y-px"
                >
                  Book a 30-min call
                </a>
              </div>
              <h2 id="form" className="m-0 pr-[200px] text-[26px] font-medium tracking-[-0.02em] md:pr-[220px] md:text-[28px]">
                Project details
              </h2>
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </div>
      <SiteFooter />
    </main>
  );
}
