import { site } from "@/lib/site";
import { SiteLink } from "./site-link";

export function SiteFooter() {
  return (
    <footer className="px-5 pt-7 pb-8 md:px-8">
      <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-4 text-sm text-graphite">
        <span>
          © {site.year} {site.name} · {site.domain}
        </span>
        <span>Demos use synthetic data only.</span>
        <span className="flex gap-5">
          <SiteLink href="/work" className="no-underline hover:text-ink">Work</SiteLink>
          <SiteLink href="/services" className="no-underline hover:text-ink">Services</SiteLink>
          <SiteLink href="/about" className="no-underline hover:text-ink">About</SiteLink>
          <SiteLink href="/contact" className="no-underline hover:text-ink">Contact</SiteLink>
        </span>
      </div>
    </footer>
  );
}
