import { Link } from "@tanstack/react-router";
import { Image } from "@/components/ui/image";
import ActionLink from "@/components/site/ActionLink";
import RuneMark from "@/components/site/RuneMark";
import { IMAGES, LOGO_ROUND } from "@/lib/brand";

export default function Hero({ content }) {
  const lines = (content.hero_headline || "").split("\n").filter(Boolean);

  return (
    <section className="relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden bg-ink text-white">
      <Image
        src={IMAGES.hero}
        alt="Miniature STEM racing car photographed on a competition track"
        className="absolute inset-0 h-full w-full"
        fittingType="fill"
        focalPointX={0.6}
        focalPointY={0.45}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/20" aria-hidden="true" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-ink/80" aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage: "linear-gradient(to right, rgba(255,255,255,0.16) 1px, transparent 1px)",
          backgroundSize: "160px 100%",
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto w-full max-w-[1400px] px-5 pb-14 pt-32 md:px-8 md:pb-20">
        <div className="flex items-center gap-3">
          <span className="h-px w-6 bg-signal" aria-hidden="true" />
          <img src={LOGO_ROUND} alt="" aria-hidden="true" className="h-7 w-7" width="28" height="28" />
          <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-white/60">
            {content.hero_eyebrow}
          </span>
          <RuneMark className="ml-1 text-signal/70" runeClassName="h-3 w-3" />
        </div>

        <h1 className="mt-6 max-w-5xl font-heading text-[clamp(2.4rem,7.4vw,6.4rem)] font-semibold uppercase leading-[0.9] tracking-[-0.04em]">
          {lines.map((line, index) => (
            <span key={line} className="block animate-fade-up" style={{ animationDelay: `${index * 120}ms` }}>
              {line}
            </span>
          ))}
        </h1>

        <p className="mt-7 max-w-md text-base leading-relaxed text-white/70 md:text-lg">
          {content.hero_subheadline}
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-3">
          <ActionLink to="/team">
            Meet the Team
            <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">
              →
            </span>
          </ActionLink>
          <ActionLink to="/about" variant="ghost">
            Explore Our Journey
          </ActionLink>
          <Link
            to="/partners"
            hash="enquire"
            className="px-2 py-4 font-mono text-[11px] uppercase tracking-[0.2em] text-white/60 underline decoration-white/30 underline-offset-[6px] transition-colors hover:text-signal hover:decoration-signal"
          >
            Partner with us
          </Link>
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-white/15 pt-5">
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/45">
            {content.hero_meta_left}
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/45">
            {content.hero_meta_right}
          </span>
          <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-signal/85">
            <span className="h-1.5 w-1.5 rounded-full bg-signal" aria-hidden="true" />
            Systems nominal
          </span>
          <span className="ml-auto hidden items-center gap-2 md:flex" aria-hidden="true">
            {[0, 1, 2].map((index) => (
              <span
                key={index}
                className="animate-arrow-slide text-brand"
                style={{ animationDelay: `${index * 180}ms` }}
              >
                ›
              </span>
            ))}
          </span>
        </div>
      </div>

      <div className="relative mx-auto mb-6 flex w-full max-w-[1400px] justify-center px-5 md:px-8">
        <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/35">Scroll</span>
      </div>
    </section>
  );
}