import { nav, site } from "@/lib/site";
import { LogoMark } from "./logo";
import { SiteLink } from "./site-link";

/** Dark rounded footer, sitting just under the closing block. */
export function SiteFooter() {
  return (
    <footer className="px-[var(--gut)] pt-2 pb-[var(--gut)]">
      <div className="flex flex-col gap-16 rounded-[28px] bg-[#232427] p-6 text-[#ececea] md:rounded-[36px] md:p-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="flex flex-col items-start gap-6 md:col-span-6">
            <p className="m-0 max-w-[22em] text-[22px] leading-[1.2] tracking-[-0.01em] md:text-[28px]">
              AnchorSoft Systems builds AI software for businesses in the US, Canada, the UK and the Gulf, from Pakistan.
            </p>
            <SiteLink href="/contact#form" className="group inline-flex items-center gap-3 rounded-full bg-white/10 py-1.5 pr-1.5 pl-5 text-[15px] text-white no-underline transition-colors hover:bg-white/15">
              Start a project
              <span className="grid size-10 place-items-center rounded-full bg-coral text-ink transition-transform duration-300 group-hover:-rotate-45">→</span>
            </SiteLink>
          </div>
          <div className="grid grid-cols-2 gap-6 text-[15px] md:col-span-5 md:col-start-8">
            <ul className="m-0 flex list-none flex-col p-0">
              {nav.map((n) => (
                <li key={n.href}>
                  <SiteLink href={n.href} className="inline-block py-1.5 text-[#b4b6bb] no-underline hover:text-white">
                    {n.label}
                  </SiteLink>
                </li>
              ))}
            </ul>
            <ul className="m-0 flex list-none flex-col p-0 text-[#b4b6bb]">
              <li>
                <SiteLink href="/work/relay" className="inline-block py-1.5 text-[#b4b6bb] no-underline hover:text-white">Relay</SiteLink>
              </li>
              <li>
                <SiteLink href="/work/ledgerlens" className="inline-block py-1.5 text-[#b4b6bb] no-underline hover:text-white">LedgerLens</SiteLink>
              </li>
              <li>
                <SiteLink href="/work/marketflow" className="inline-block py-1.5 text-[#b4b6bb] no-underline hover:text-white">MarketFlow</SiteLink>
              </li>
              <li className="pt-3 text-[13px]">Demos use synthetic data only.</li>
            </ul>
          </div>
        </div>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <span className="flex items-center gap-3">
            <LogoMark size={44} />
            <span className="text-[28px] font-semibold tracking-[-0.04em] md:text-[36px]">
              anchorsoft<span className="text-coral">.</span>
            </span>
          </span>
          <span className="text-sm text-[#a6a8ae]">
            © {site.year} {site.name} · {site.domain}
          </span>
        </div>
      </div>
    </footer>
  );
}
