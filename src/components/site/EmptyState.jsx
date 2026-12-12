export default function EmptyState({ title, description, tone = "light" }) {
  const isDark = tone === "dark";
  return (
    <div
      className={`border p-8 md:p-12 ${
        isDark ? "border-white/15 bg-white/5 text-white" : "border-ink/15 bg-ink/[0.02] text-ink"
      }`}
    >
      <p className={`font-mono text-[10px] uppercase tracking-[0.24em] ${isDark ? "text-brand" : "text-brand-ink"}`}>
        Pending publication
      </p>
      <h3 className="mt-4 font-heading text-xl font-semibold uppercase tracking-tight md:text-2xl">{title}</h3>
      <p className={`mt-3 max-w-xl text-sm leading-relaxed ${isDark ? "text-white/60" : "text-ink/70"}`}>
        {description}
      </p>
    </div>
  );
}