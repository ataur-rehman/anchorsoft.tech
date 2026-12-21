"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { useEffect, useRef, useState } from "react";
import { products } from "@/lib/products";
import { GoArrow } from "./go-arrow";
import { LiveVisual } from "./live-visuals";
import { SiteLink } from "./site-link";
import { SplitHeadline } from "./split-headline";

const cardBg: Record<string, string> = {
  relay: "#4f46e5",
  ledgerlens: "#1b2a4a",
  marketflow: "#1f7a4d",
};

/**
 * The work, as a sticky horizontal run on large screens: scroll down and the
 * three products slide past, each one running its own live loop. Built on
 * position: sticky, so nothing jumps when the run starts or ends.
 */
export function WorkShowcase() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [distance, setDistance] = useState(0);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const measure = () => {
      const el = track.current;
      setDistance(
        mq.matches && !reduce && el
          ? Math.max(0, el.scrollWidth - window.innerWidth + 64)
          : 0,
      );
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (track.current) ro.observe(track.current);
    window.addEventListener("resize", measure);
    mq.addEventListener("change", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
      mq.removeEventListener("change", measure);
    };
  }, [reduce]);

  const { scrollYProgress } = useScroll({
    target: section,
    offset: ["start start", "end end"],
  });
  const smooth = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 30,
    mass: 0.4,
  });
  const x = useTransform(smooth, (v) => -v * distance);

  const pinned = distance > 0;

  return (
    <section
      ref={section}
      id="work"
      className="relative"
      style={pinned ? { height: `calc(100vh + ${distance}px)` } : undefined}
    >
      <div
        className={
          pinned
            ? "sticky top-0 flex h-screen flex-col justify-center overflow-hidden"
            : "overflow-x-auto overflow-y-hidden py-20"
        }
      >
        <div className="mx-auto mb-10 flex w-full max-w-[1240px] items-end justify-between gap-6 px-5 md:px-8">
          <SplitHeadline
            as="h2"
            text="Three products. Open any of them."
            accent="Open"
            className="text-[34px] leading-[1.05] font-medium tracking-[-0.03em] md:text-[56px]"
          />
          <div
            className="hidden h-[3px] w-40 overflow-hidden rounded-full bg-line lg:block"
            aria-hidden="true"
          >
            <motion.div
              className="h-full origin-left bg-coral"
              style={{ scaleX: pinned ? smooth : 0 }}
            />
          </div>
        </div>
        <motion.div
          ref={track}
          style={pinned ? { x } : undefined}
          className="flex flex-col gap-4 px-5 md:px-8 lg:w-max lg:flex-row lg:gap-6 lg:pl-[max(2rem,calc((100vw-1240px)/2))] lg:will-change-transform"
        >
          {products.map((p, i) => (
            <article
              key={p.slug}
              className="cut spot relative flex w-full flex-col gap-5 p-6 text-white md:p-8 lg:h-[min(62vh,560px)] lg:min-h-0 lg:w-[min(78vw,880px)]"
              style={
                {
                  "--s": "#f7f7f4",
                  background: cardBg[p.slug],
                } as React.CSSProperties
              }
            >
              <div className="tab">
                <SiteLink
                  className="go bg-ink text-white"
                  href={`/work/${p.slug}`}
                  aria-label={`Open ${p.name} case study`}
                >
                  <GoArrow />
                </SiteLink>
              </div>
              <div className="flex items-baseline gap-4 pr-[72px]">
                <span className="font-mono text-sm opacity-60">0{i + 1}</span>
                <h3 className="m-0 text-[40px] leading-none font-medium tracking-[-0.03em] md:text-[56px]">
                  {p.name}
                </h3>
                <span className="hidden text-[15px] opacity-75 sm:inline">
                  {p.category}
                </span>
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
        </motion.div>
      </div>
    </section>
  );
}
