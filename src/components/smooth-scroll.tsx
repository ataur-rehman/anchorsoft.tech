"use client";

import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/**
 * Gentle smooth scrolling. Lenis drives the real window scroll, so scroll
 * effects follow it without extra wiring.
 *
 * Lenis keeps gliding for a moment after a wheel scroll. If a link is clicked
 * during that glide, the glide must not carry into the next page, so a click
 * on a link to another page stops it at once, and every new page starts at
 * the top. A link that names a #section then glides to it.
 */
export function SmoothScroll() {
  const lenis = useRef<Lenis | null>(null);
  const pathname = usePathname();
  const first = useRef(true);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const l = new Lenis({ duration: 1.05, autoRaf: true, anchors: { offset: -96 } });
    lenis.current = l;
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a || a.target === "_blank" || a.origin !== location.origin) return;
      if (a.pathname !== location.pathname) {
        l.scrollTo(l.scroll, { immediate: true, force: true });
      } else if (a.hash) {
        const target = document.getElementById(decodeURIComponent(a.hash.slice(1)));
        if (target) {
          e.preventDefault();
          l.scrollTo(target, { offset: -96 });
        }
      }
    };
    document.addEventListener("click", onClick, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      l.destroy();
      lenis.current = null;
    };
  }, []);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const l = lenis.current;
    if (l) l.scrollTo(0, { immediate: true, force: true });
    else window.scrollTo(0, 0);
    // A link to a #section opens the page at the top, then glides there
    // once the page has settled.
    const id = decodeURIComponent(location.hash.slice(1));
    if (!id) return;
    const timer = window.setTimeout(() => {
      const target = document.getElementById(id);
      if (!target) return;
      if (l) l.scrollTo(target, { offset: -96 });
      else target.scrollIntoView();
    }, 700);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  return null;
}
