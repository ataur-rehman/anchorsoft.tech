/** A slow, endless band of words. Pauses on hover and for reduced motion. */
export function Marquee({ items, className }: { items: string[]; className?: string }) {
  const row = (hidden?: boolean) => (
    <ul className="m-0 flex shrink-0 list-none items-center gap-10 p-0 pr-10" aria-hidden={hidden || undefined}>
      {items.map((t) => (
        <li key={t} className="flex items-center gap-10 whitespace-nowrap">
          {t}
          <span className="size-1.5 rounded-full bg-coral" />
        </li>
      ))}
    </ul>
  );
  return (
    <div className={`marquee group flex overflow-hidden ${className ?? ""}`}>
      <div className="marquee-track flex">
        {row()}
        {row(true)}
      </div>
    </div>
  );
}
