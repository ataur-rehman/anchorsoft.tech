"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Fragment, useEffect, useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

/**
 * GSAP moment 2 of 2: as you scroll through "How it is built", each part of
 * the system lights up in turn, the way a request travels through it.
 */
export function ArchFlow({ parts }: { parts: { title: string; body: string }[] }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const boxes = el.querySelectorAll<HTMLElement>("[data-box]");
    const arrows = el.querySelectorAll<HTMLElement>("[data-arrow]");
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: { trigger: el, start: "top 75%", end: "bottom 45%", scrub: 0.6 },
      });
      boxes.forEach((box, i) => {
        tl.to(box, { borderColor: "#ff5a36", backgroundColor: "#22140f", duration: 0.5 }, i);
        if (i > 0) tl.to(boxes[i - 1], { borderColor: "#2e3035", backgroundColor: "#1b1c20", duration: 0.5 }, i);
        if (arrows[i]) tl.fromTo(arrows[i], { opacity: 0.25 }, { opacity: 1, duration: 0.5 }, i + 0.4);
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={root} className="flex flex-col gap-2.5 md:flex-row md:flex-wrap">
      {parts.map((p, i) => (
        <Fragment key={p.title}>
          {i > 0 && (
            <span data-arrow aria-hidden="true" className="self-center text-xl text-coral-soft max-md:rotate-90">
              →
            </span>
          )}
          <div
            data-box
            className="flex flex-[1_1_160px] flex-col gap-1.5 rounded-[18px] border border-rim bg-char p-4"
          >
            <b className="font-semibold text-white">{p.title}</b>
            <span className="text-sm text-muted">{p.body}</span>
          </div>
        </Fragment>
      ))}
    </div>
  );
}
