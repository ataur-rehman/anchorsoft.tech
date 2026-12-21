"use client";

import Lenis from "lenis";
import { useEffect } from "react";

/** Gentle smooth scrolling. Off when the visitor prefers reduced motion. */
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({
      duration: 1.05,
      anchors: { offset: -24 },
      autoRaf: true,
    });
    (window as unknown as { __lenis?: Lenis }).__lenis = lenis;
    return () => lenis.destroy();
  }, []);
  return null;
}
