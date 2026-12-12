import { cn } from "@/lib/utils";

export default function SectionLabel({ children, tone = "light", className }) {
  const line = tone === "dark" ? "bg-white/25" : "bg-ink/20";
  const text = tone === "dark" ? "text-white/60" : "text-ink/70";
  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <span className="h-px w-4 bg-signal" aria-hidden="true" />
      <span className={cn("h-px w-6", line)} aria-hidden="true" />
      <span className={cn("ml-1.5 font-mono text-[11px] uppercase tracking-[0.24em]", text)}>{children}</span>
    </div>
  );
}