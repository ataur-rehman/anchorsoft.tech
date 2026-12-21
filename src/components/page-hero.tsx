import { Reveal } from "./reveal";
import { SiteHeader } from "./site-header";

export function PageHero({ eyebrow, title, aside }: { eyebrow: string; title: string; aside: string }) {
  return (
    <div className="bg-night px-5 pt-5 pb-20 text-white md:px-8 md:pb-24">
      <SiteHeader />
      <div className="mx-auto mt-16 grid max-w-[1240px] grid-cols-1 items-end gap-6 md:mt-[72px] md:grid-cols-12 md:gap-4">
        <Reveal className="flex flex-col gap-[18px] md:col-span-8">
          <span className="text-base text-muted">{eyebrow}</span>
          <h1 className="m-0 text-[42px] leading-none font-medium tracking-[-0.035em] md:text-[72px]">{title}</h1>
        </Reveal>
        <Reveal delay={0.06} className="md:col-span-4">
          <p className="m-0 text-lg leading-[1.55] text-mist">{aside}</p>
        </Reveal>
      </div>
    </div>
  );
}
