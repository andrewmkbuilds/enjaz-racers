import { Link } from "@tanstack/react-router";

const STEPS = ["Regionals", "Qualified", "Nationals 2026"];

export default function NationalsStrip() {
  return (
    <section className="border-y border-white/10 bg-ink py-6 text-white md:py-7">
      <div className="mx-auto flex max-w-[1400px] flex-col gap-5 px-5 md:flex-row md:items-center md:justify-between md:gap-8 md:px-8">
        <div className="flex items-center gap-3">
          <span className="h-1.5 w-1.5 bg-signal" aria-hidden="true" />
          <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-white/70">
            Achieved / STEM Racing 2026
          </span>
        </div>

        <ol className="flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[11px] uppercase tracking-[0.18em]">
          {STEPS.map((step, index) => (
            <li key={step} className="flex items-center gap-3">
              {index > 0 ? (
                <span className="text-brand" aria-hidden="true">
                  →
                </span>
              ) : null}
              <span className={index === STEPS.length - 1 ? "text-white" : "text-white/60"}>
                {step}
              </span>
            </li>
          ))}
        </ol>

        <Link
          to="/about"
          className="group inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-brand transition-colors hover:text-signal"
        >
          Our journey
          <span
            aria-hidden="true"
            className="transition-transform duration-200 group-hover:translate-x-1"
          >
            →
          </span>
        </Link>
      </div>
    </section>
  );
}