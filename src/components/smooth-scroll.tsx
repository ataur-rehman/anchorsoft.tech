"use client";

import Lenis from "lenis";
import { useEffect } from "react";

/**
 * Gentle smooth scrolling. Lenis drives the real window scroll, so scroll
 * effects (Motion, and GSAP on the case studies) follow it without extra
 * wiring, and GSAP stays off the pages that do not use it.
 */
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ duration: 1.05, autoRaf: true, anchors: { offset: -96 } });
    return () => lenis.destroy();
  }, []);
  return null;
}
