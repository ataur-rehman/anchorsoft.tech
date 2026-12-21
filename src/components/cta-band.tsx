import { overlapNote } from "@/lib/site";
import { NotchArrow } from "./notch-action";
import { Reveal } from "./reveal";
import { SiteLink } from "./site-link";

/** The closing call to action: one solid colour block, stacked on the footer. */
export function CtaBand({
  title = "Have something to build?",
  second = "Let\u2019s talk.",
  bg = "#ff5a36",
  fg = "#111214",
}: {
  title?: string;
  second?: string;
  bg?: string;
  fg?: string;
}) {
  return (
    <section className="px-[var(--gut)] pt-16 md:pt-24">
      <Reveal>
        <SiteLink
          href="/contact"
          className="group relative flex min-h-[260px] flex-col justify-between gap-10 overflow-hidden rounded-[28px] p-6 no-underline md:min-h-[300px] md:rounded-[36px] md:p-10"
          style={{ background: bg, color: fg }}
        >
          <h2 className="m-0 text-[44px] leading-[0.98] font-semibold tracking-[-0.04em] md:text-[76px]">
            {title}
            <br />
            {second}
          </h2>
          <span className="hidden max-w-[60%] font-mono text-xs opacity-75 md:block md:text-sm">Reply in one working day · {overlapNote}</span>
          <NotchArrow label="Book a call" />
        </SiteLink>
      </Reveal>
    </section>
  );
}
