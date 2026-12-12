import { cn } from "@/lib/utils";

export default function Marquee({ items, className }) {
  const row = [...items, ...items];
  return (
    <div className={cn("relative overflow-hidden border-y border-white/10 bg-ink py-4", className)}>
      <div className="flex w-max animate-marquee items-center gap-10 whitespace-nowrap">
        {row.map((item, index) => (
          <span key={`${item}-${index}`} className="flex items-center gap-10">
            <span className="font-mono text-[11px] uppercase tracking-[0.28em] text-white/70">{item}</span>
            <span
              className={cn("h-1.5 w-1.5 rotate-45", index % 2 === 0 ? "bg-brand" : "bg-signal")}
              aria-hidden="true"
            />
          </span>
        ))}
      </div>
    </div>
  );
}