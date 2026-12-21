import { ArrowDown, ArrowRight } from "lucide-react";
import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";
import { SiteLink } from "./site-link";

/** A round black arrow button that turns on hover. */
export function RoundArrow({ down = false, light = false, className }: { down?: boolean; light?: boolean; className?: string }) {
  const Icon = down ? ArrowDown : ArrowRight;
  return (
    <span
      className={cn(
        "grid size-12 shrink-0 place-items-center rounded-full transition-transform duration-300 ease-out md:size-14",
        down ? "group-hover:translate-y-1" : "group-hover:-rotate-45",
        light ? "bg-white text-ink" : "bg-ink text-white",
        className,
      )}
    >
      <Icon size={20} aria-hidden="true" />
    </span>
  );
}

/**
 * The bottom-right notch of a card: the round arrow sits in a cut in the
 * surface colour (bg), and its label rests just to the left, on the card.
 * Put it inside a `relative` card that is itself the link (`group`).
 */
export function NotchArrow({ label, bg = "#f7f7f4", tone = "dark" }: { label?: string; bg?: string; tone?: "dark" | "light" }) {
  return (
    <>
      {label && (
        <span className={cn("absolute right-[84px] bottom-5 text-[17px] font-medium md:right-[96px] md:bottom-6", tone === "light" ? "text-white" : "text-ink")}>
          {label}
        </span>
      )}
      <span className="notch notch-br p-2 pt-2 pl-2" style={{ "--nb": bg } as CSSProperties}>
        <RoundArrow />
      </span>
    </>
  );
}

/** A pill button with a round arrow, for links in body text. */
export function ArrowLink({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <SiteLink href={href} className={cn("group inline-flex items-center gap-3 text-[17px] font-medium text-ink no-underline", className)}>
      {children}
      <RoundArrow className="size-11 md:size-11" />
    </SiteLink>
  );
}
