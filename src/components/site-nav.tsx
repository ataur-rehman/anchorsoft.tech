"use client";

import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav } from "@/lib/site";
import { cn } from "@/lib/utils";
import { Logo } from "./logo";
import { SiteLink } from "./site-link";

/**
 * The header, fixed on every page: the logo hangs in a page-coloured notch
 * cut into whatever scrolls beneath it, the links sit in a see-through pill,
 * and a round button books a call. On phones the pill becomes a Menu button.
 */
export function SiteNav() {
  const [open, setOpen] = useState(false);
  const path = usePathname() ?? "/";

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isOn = (href: string) => path === href || path.startsWith(`${href}/`) || path === `${href.slice(1)}.html`;

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
      {/* On phones a plain bar sits behind the logo and menu, so page content
          never shows through beside them while scrolling. */}
      <div className="pointer-events-auto absolute inset-x-0 top-0 h-[64px] bg-paper md:hidden" aria-hidden="true" />
      <div className="notch nav-notch pointer-events-auto flex h-[64px] items-center pr-4 pl-[calc(var(--gut)+6px)] md:h-[84px] md:pr-6">
        <SiteLink href="/" aria-label="AnchorSoft Systems home" className="no-underline">
          <Logo tone="light" />
        </SiteLink>
      </div>

      <nav
        aria-label="Main"
        className="pointer-events-auto absolute top-[16px] left-[236px] hidden h-[52px] items-center gap-1 rounded-full bg-white/[0.88] px-2 text-[15px] text-ink shadow-[0_8px_30px_-12px_rgba(0,0,0,0.25)] ring-1 ring-black/5 backdrop-blur-2xl backdrop-saturate-150 md:flex"
      >
        {nav.map((item) => (
          <SiteLink
            key={item.href}
            href={item.href}
            className={cn(
              "rounded-full px-3 py-2 no-underline transition-colors duration-150 lg:px-4",
              isOn(item.href) ? "bg-ink text-white" : "hover:bg-black/5",
            )}
          >
            {item.label}
          </SiteLink>
        ))}
      </nav>

      <div className="pointer-events-auto absolute top-[10px] right-[calc(var(--gut)+8px)] flex items-center gap-2 md:top-[16px]">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="h-11 rounded-full bg-coral px-5 text-[15px] font-semibold text-ink md:hidden"
        >
          {open ? "Close" : "Menu"}
        </button>
        <SiteLink
          href="/contact"
          className="group hidden h-[52px] items-center gap-3 rounded-full bg-white/[0.88] pr-1.5 pl-5 text-[15px] font-medium text-ink no-underline shadow-[0_8px_30px_-12px_rgba(0,0,0,0.25)] ring-1 ring-black/5 backdrop-blur-2xl md:flex"
        >
          Book a call
          <span className="grid size-10 place-items-center rounded-full bg-ink text-white transition-transform duration-300 group-hover:rotate-45">
            <ArrowUpRight size={18} aria-hidden="true" />
          </span>
        </SiteLink>
      </div>

      <AnimatePresence>
        {open && (
          <motion.button
            key="backdrop"
            type="button"
            aria-label="Close menu"
            onClick={() => setOpen(false)}
            className="pointer-events-auto fixed inset-0 -z-10 bg-black/40 backdrop-blur-[2px] md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          />
        )}
        {open && (
          <motion.nav
            key="menu"
            id="mobile-menu"
            aria-label="Main"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 380, damping: 30 }}
            className="pointer-events-auto absolute inset-x-3 top-[72px] flex flex-col gap-1 rounded-[28px] bg-ink p-3 text-white shadow-2xl md:hidden"
          >
            {[...nav, { href: "/", label: "Home" }].map((item) => (
              <SiteLink
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={cn("flex items-center justify-between rounded-2xl px-4 py-4 text-[22px] font-medium no-underline", isOn(item.href) && item.href !== "/" ? "bg-white/10" : "hover:bg-white/5")}
              >
                {item.label}
                <ArrowUpRight size={20} aria-hidden="true" className="text-white/50" />
              </SiteLink>
            ))}
            <SiteLink href="/contact" onClick={() => setOpen(false)} className="mt-2 rounded-2xl bg-coral px-4 py-4 text-center text-[17px] font-semibold text-ink no-underline">
              Book a 30-minute call
            </SiteLink>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
