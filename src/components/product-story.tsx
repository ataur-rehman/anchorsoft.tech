"use client";

import { motion, useInView, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { Story } from "@/lib/stories";
import { cn } from "@/lib/utils";
import { RoundArrow } from "./notch-action";
import { LiveVisual } from "./live-visuals";
import { SiteLink } from "./site-link";

const STEP_MS = 2600;

/**
 * One product, explained: plain captions on the left move in step with the
 * live demo on the right. Click a caption to jump to that moment.
 */
export function ProductStory({ story, index }: { story: Story; index: number }) {
  const wrap = useRef<HTMLDivElement>(null);
  const inView = useInView(wrap, { margin: "-20% 0px" });
  const [step, setStep] = useState(0);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const id = setTimeout(() => setStep((s) => (s + 1) % story.steps), STEP_MS);
    return () => clearTimeout(id);
  }, [inView, step, tick, story.steps]);

  const active = story.map[step];

  // the card sinks back a little as the next one slides over it
  const { scrollYProgress } = useScroll({ target: wrap, offset: ["start start", "end start"] });
  const wide = useSyncExternalStore(subscribeWide, isWide, () => false);
  const scale = useTransform(scrollYProgress, [0, 1], wide ? [1, 0.92] : [1, 1]);
  const dim = useTransform(scrollYProgress, [0, 1], wide ? [0, 0.35] : [0, 0]);

  return (
    <div ref={wrap} className="lg:sticky lg:top-[100px] lg:h-[calc(100vh-124px)] lg:max-h-[680px]">
      <motion.article
        style={{ scale, background: story.color }}
        initial={{ clipPath: "inset(10% 5% 0% 5% round 32px)", opacity: 0.4 }}
        whileInView={{ clipPath: "inset(0% 0% 0% 0% round 32px)", opacity: 1 }}
        viewport={{ once: true, margin: "-10% 0px" }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative grid h-full origin-top grid-cols-1 gap-8 rounded-[28px] p-6 pb-24 text-white md:rounded-[36px] md:p-10 md:pb-24 lg:grid-cols-12 lg:pb-10"
      >
        <motion.div style={{ opacity: dim }} className="pointer-events-none absolute inset-0 z-[2] rounded-[inherit] bg-night" aria-hidden="true" />
        <span className="absolute right-[84px] bottom-5 z-[3] text-[17px] font-medium text-white md:right-[96px] md:bottom-6">Open case study</span>
        <SiteLink
          href={`/work/${story.slug}`}
          aria-label={`Open the ${story.name} case study`}
          className="group notch notch-br z-[3] p-2 no-underline"
        >
          <RoundArrow />
        </SiteLink>

        <div className="flex flex-col gap-7 lg:col-span-5">
          <div className="flex flex-col gap-3">
            <span className="font-mono text-sm text-white/65">
              0{index + 1} · {story.kind}
            </span>
            <h3 className="m-0 text-[44px] leading-none font-medium tracking-[-0.04em] md:text-[64px]">{story.name}</h3>
            <p className="m-0 max-w-[20em] text-xl leading-[1.3] md:text-2xl">{story.what}</p>
          </div>

          <ol className="m-0 flex list-none flex-col gap-1 p-0">
            {story.captions.map((c, i) => {
              const on = i === active;
              return (
                <li key={c.title}>
                  <button
                    type="button"
                    onClick={() => {
                      setStep(story.map.indexOf(i));
                      setTick((t) => t + 1);
                    }}
                    className={cn(
                      "flex w-full cursor-pointer gap-4 rounded-2xl p-3 text-left transition-[background-color,opacity] duration-300",
                      on ? "bg-white/12 opacity-100" : "opacity-55 hover:opacity-85",
                    )}
                    aria-current={on || undefined}
                  >
                    <span className={cn("mt-0.5 grid size-7 flex-none place-items-center rounded-full font-mono text-xs transition-colors duration-300", on ? "bg-coral text-ink" : "bg-white/15")}>
                      {i + 1}
                    </span>
                    <span className="flex flex-1 flex-col gap-1">
                      <b className="text-[17px] font-semibold">{c.title}</b>
                      <motion.span
                        initial={false}
                        animate={{ height: on ? "auto" : 0, opacity: on ? 1 : 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden text-[15px] leading-snug text-white/80"
                      >
                        {c.body}
                      </motion.span>
                      {on && (
                        <span className="mt-2 h-0.5 overflow-hidden rounded-full bg-white/15">
                          <motion.span
                            key={`${step}-${tick}`}
                            className="block h-full origin-left bg-coral"
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: inView ? 1 : 0 }}
                            transition={{ duration: (STEP_MS * (story.map.filter((m) => m === i).length - story.map.slice(0, step).filter((m) => m === i).length)) / 1000, ease: "linear" }}
                          />
                        </span>
                      )}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>

          <span className="mt-auto pb-2 text-sm text-white/65">For {story.forWho.toLowerCase()}</span>
        </div>

        <div className="relative z-[1] min-h-[300px] sm:min-h-[360px] lg:col-span-7 lg:mb-14 lg:min-h-0">
          <div className="absolute inset-0 flex flex-col">
            <span className="mb-3 flex items-center gap-2 font-mono text-xs text-white/65">
              <span className="size-1.5 animate-pulse rounded-full bg-coral" />
              live demo · sample data
            </span>
            <SiteLink
              href={`/work/${story.slug}`}
              data-cursor="Open"
              aria-label={`${story.name}: open the case study`}
              className="block min-h-0 flex-1 text-inherit no-underline"
            >
              <LiveVisual slug={story.slug} dark step={step} />
            </SiteLink>
          </div>
        </div>
      </motion.article>
    </div>
  );
}

function subscribeWide(cb: () => void) {
  const mq = window.matchMedia("(min-width: 1024px)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}
const isWide = () => window.matchMedia("(min-width: 1024px)").matches;

export function ProductStories({ stories }: { stories: Story[] }) {
  return (
    <div className="flex flex-col gap-6 lg:gap-10">
      {stories.map((s, i) => (
        <ProductStory key={s.slug} story={s} index={i} />
      ))}
    </div>
  );
}
