import { Link } from "@tanstack/react-router";
import { LOGO_ROUND } from "@/lib/brand";

export function NotFound({ children }) {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-ink px-6 text-center text-white">
      <div className="checker-strip absolute inset-x-0 top-0 h-2 opacity-80" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0 opacity-20" aria-hidden="true">
        <div className="clip-arrow absolute left-1/2 top-1/2 h-64 w-96 -translate-x-1/2 -translate-y-1/2 bg-brand/30" />
      </div>

      <div className="relative">
        <img src={LOGO_ROUND} alt="Enjaz Racers" className="mx-auto h-14 w-14" width="56" height="56" />
        <p className="mt-8 font-mono text-[10px] uppercase tracking-[0.3em] text-white/45">Error 404</p>
        <h1 className="mt-4 font-heading text-[clamp(2.5rem,9vw,6rem)] font-semibold uppercase leading-[0.9] tracking-[-0.04em]">
          Off the track
        </h1>
        <p className="mx-auto mt-5 max-w-md text-sm leading-relaxed text-white/60">
          {children ?? "That page does not exist. It may have moved, or the link may be wrong."}
        </p>

        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Link
            to="/"
            className="bg-brand px-6 py-3.5 font-mono text-[10px] uppercase tracking-[0.2em] text-white transition-colors hover:bg-brand/90"
          >
            Back to home
          </Link>
          <Link
            to="/contact"
            className="border border-white/30 px-6 py-3.5 font-mono text-[10px] uppercase tracking-[0.2em] text-white transition-colors hover:border-signal hover:text-signal"
          >
            Contact the team
          </Link>
        </div>
      </div>
    </div>
  );
}