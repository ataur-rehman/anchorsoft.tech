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
          <SiteLink href="/services" className="no-underline hover:text-ink">Services</SiteLink>
          <SiteLink href="/about" className="no-underline hover:text-ink">About</SiteLink>
          <a href={site.social.github} className="no-underline hover:text-ink">GitHub</a>
          <a href={site.social.linkedin} className="no-underline hover:text-ink">LinkedIn</a>
        </span>
      </div>
    </footer>
  );
}
