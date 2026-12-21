import { overlapNote, site } from "@/lib/site";
import { Reveal } from "./reveal";
import { SiteLink } from "./site-link";

/** The closing call to action: a dark cutout card with the button in its notch. */
export function CtaBand({
  title = "Have a product to build? Let\u2019s talk for 30 minutes.",
}: {
  title?: string;
}) {
  return (
    <section className="px-5 pt-8 pb-2 md:px-8">
      <Reveal>
        <div
          className="cut mx-auto grid max-w-[1240px] grid-cols-1 items-end gap-6 bg-night px-7 pt-24 pb-10 text-white md:grid-cols-12 md:px-16 md:py-[72px]"
          style={{ "--s": "#f7f7f4" } as React.CSSProperties}
        >
          <div className="tab !w-[200px] !pr-2.5 !pb-2.5 md:!w-[220px]">
            <SiteLink
              href="/contact"
              className="grid h-[52px] flex-1 place-items-center rounded-2xl bg-coral font-semibold text-ink no-underline transition-transform duration-150 hover:-translate-y-px"
            >
              Book a call
            </SiteLink>
          </div>
          <h2 className="m-0 text-[40px] leading-none font-medium tracking-[-0.035em] md:col-span-7 md:text-[60px]">
            {title}
          </h2>
          <div className="flex flex-col gap-3.5 text-base text-mist md:col-span-5">
            <span>We reply within one working day.</span>
            <span className="font-mono text-white">{site.contact.email}</span>
            <span>{overlapNote}</span>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
