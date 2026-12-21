import { cn } from "@/lib/utils";

/** Logo C, "Arch": a rounded tile with an arch holding a coral point. */
export function LogoMark({
  size = 32,
  tone = "dark",
  className,
}: {
  size?: number;
  /** Which ground the mark sits on */
  tone?: "dark" | "light";
  className?: string;
}) {
  const tile = tone === "dark" ? "#f7f7f4" : "#111214";
  const arch = tone === "dark" ? "#0f1012" : "#f7f7f4";
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      aria-hidden="true"
      className={className}
    >
      <rect x="4" y="4" width="56" height="56" rx="16" fill={tile} />
      <path
        d="M21 42V26a11 11 0 0 1 22 0v16"
        fill="none"
        stroke={arch}
        strokeWidth="5.5"
        strokeLinecap="round"
      />
      <circle cx="32" cy="46" r="4.5" fill="#ff5a36" />
    </svg>
  );
}

export function Logo({
  tone = "dark",
  className,
}: {
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <span className={cn("flex items-center gap-2", className)}>
      <LogoMark size={34} tone={tone} />
      <span
        className={cn(
          "text-[21px] font-semibold tracking-[-0.04em]",
          tone === "dark" ? "text-white" : "text-ink",
        )}
      >
        anchorsoft<span className="text-coral">.</span>
        <span className="sr-only"> AnchorSoft Systems</span>
      </span>
    </span>
  );
}
