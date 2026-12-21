"use client";

import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { nav } from "@/lib/site";
import { Logo } from "./logo";
import { SiteLink } from "./site-link";

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="relative z-20 mx-auto flex max-w-[1240px] items-center justify-between gap-6 text-[#ececea]">
      <SiteLink href="/" aria-label="AnchorSoft Systems home" className="no-underline">
        <Logo />
      </SiteLink>

      <nav aria-label="Main" className="hidden gap-7 text-[15px] text-mist md:flex">
        {nav.map((item) => (
          <SiteLink
            key={item.href}
            href={item.href}
            className="no-underline transition-colors duration-150 hover:text-white"
          >
            {item.label}
          </SiteLink>
        ))}
      </nav>

      <div className="flex items-center gap-2">
        <SiteLink
          href="/contact"
          className="rounded-full bg-white px-5 py-3 text-[15px] font-medium text-ink no-underline transition-transform duration-150 hover:-translate-y-px"
        >
          Book a call
        </SiteLink>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="grid size-11 place-items-center rounded-full border border-edge text-white md:hidden"
        >
          {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label="Main"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="absolute inset-x-0 top-[calc(100%+12px)] flex flex-col rounded-3xl border border-edge bg-char p-3 md:hidden"
          >
            {nav.map((item) => (
              <SiteLink
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-2xl px-4 py-3.5 text-[17px] text-white no-underline hover:bg-white/5"
              >
                {item.label}
              </SiteLink>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
