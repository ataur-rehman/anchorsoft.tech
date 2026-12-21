import { ArrowUpRight } from "lucide-react";

export function GoArrow({ size = 20 }: { size?: number }) {
  return <ArrowUpRight size={size} strokeWidth={2} aria-hidden="true" />;
}
