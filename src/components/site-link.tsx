import Link from "next/link";
import type { ComponentProps } from "react";

type Props = Omit<ComponentProps<"a">, "href"> & { href: string };

/**
 * Internal link. Uses next/link for client-side navigation on the real site.
 * The static preview build (NEXT_PUBLIC_PREVIEW=1) uses plain anchors so each
 * page loads as its own file.
 */
export function SiteLink({ href, ...rest }: Props) {
  if (process.env.NEXT_PUBLIC_PREVIEW === "1") {
    return <a href={previewHref(href)} {...rest} />;
  }
  if (href.startsWith("#")) return <a href={href} {...rest} />;
  return <Link href={href} {...rest} />;
}

/** "/work/relay#x" becomes "relay.html#x": the preview is one flat folder. */
function previewHref(href: string) {
  if (href.startsWith("#")) return href;
  const [path, hash] = href.split("#");
  const name = path === "/" || path === "" ? "index" : path.split("/").pop();
  return `${name}.html${hash ? `#${hash}` : ""}`;
}
