"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import { products } from "@/lib/products";
import { GoArrow } from "./go-arrow";
import { LiveVisual } from "./live-visuals";
import { SiteLink } from "./site-link";
import { SplitHeadline } from "./split-headline";

gsap.registerPlugin(ScrollTrigger);

const cardBg: Record<string, string> = {
  relay: "#4f46e5",
  ledgerlens: "#1b2a4a",
  marketflow: "#1f7a4d",
};

/**
 * The work, as a pinned horizontal run on large screens: scroll down and the
 * three products slide past, each one running its own live loop.
 */
export function WorkShowcase() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const el = track.current!;
      const distance = () => el.scrollWidth - window.innerWidth + 64;
      const tween = gsap.to(el, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: section.current,
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.6,
          invalidateOnRefresh: true,
          onUpdate: (st) => {
            if (bar.current) bar.current.style.transform = `scaleX(${st.progress})`;
          },
        },
      });
      return () => tween.kill();
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={section} id="work" className="overflow-hidden py-20 lg:flex lg:h-screen lg:flex-col lg:justify-center lg:py-0">
      <div className="mx-auto mb-10 flex w-full max-w-[1240px] items-end justify-between gap-6 px-5 md:px-8">
        <SplitHeadline as="h2" text="Three products. Open any of them." accent="Open" className="text-[34px] leading-[1.05] font-medium tracking-[-0.03em] md:text-[56px]" />
        <div className="hidden h-[3px] w-40 overflow-hidden rounded-full bg-line lg:block" aria-hidden="true">
          <div ref={bar} className="h-full origin-left scale-x-0 bg-coral" />
        </div>
      </div>
      <div
        ref={track}
        className="flex flex-col gap-4 px-5 md:px-8 lg:w-max lg:flex-row lg:gap-6 lg:pl-[max(2rem,calc((100vw-1240px)/2))] lg:will-change-transform"
      >
        {products.map((p, i) => (
          <article
            key={p.slug}
            className="cut spot relative flex w-full flex-col gap-5 p-6 text-white md:p-8 lg:h-[min(62vh,560px)] lg:min-h-0 lg:w-[min(78vw,880px)]"
            style={{ "--s": "#f7f7f4", background: cardBg[p.slug] } as React.CSSProperties}
          >
            <div className="tab">
              <SiteLink className="go bg-ink text-white" href={`/work/${p.slug}`} aria-label={`Open ${p.name} case study`}>
                <GoArrow />
              </SiteLink>
            </div>
            <div className="flex items-baseline gap-4 pr-[72px]">
              <span className="font-mono text-sm opacity-60">0{i + 1}</span>
              <h3 className="m-0 text-[40px] leading-none font-medium tracking-[-0.03em] md:text-[56px]">{p.name}</h3>
              <span className="hidden text-[15px] opacity-75 sm:inline">{p.category}</span>
            </div>
            <div className="h-[300px] sm:h-[340px] lg:h-auto lg:min-h-0 lg:flex-1">
              <LiveVisual slug={p.slug} dark />
            </div>
          </article>
        ))}
        <SiteLink
          href="/contact"
          className="group flex min-h-[220px] w-full flex-col justify-between rounded-3xl border border-dashed border-stone p-8 no-underline lg:h-[min(62vh,560px)] lg:w-[340px]"
        >
          <span className="font-mono text-sm text-graphite">04</span>
          <span className="text-[34px] leading-[1.05] font-medium tracking-[-0.03em]">
            Yours could be next<span className="text-coral">.</span>
          </span>
          <span className="flex size-[52px] items-center justify-center rounded-full bg-ink text-white transition-transform duration-200 group-hover:rotate-[-45deg]">
            <GoArrow />
          </span>
        </SiteLink>
      </div>
    </section>
  );
}
