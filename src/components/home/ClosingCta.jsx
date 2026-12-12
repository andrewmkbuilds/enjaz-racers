import Reveal from "@/components/site/Reveal";
import ActionLink from "@/components/site/ActionLink";

export default function ClosingCta() {
  return (
    <section className="relative overflow-hidden bg-brand text-white">
      <div className="checker-strip absolute inset-y-0 right-0 w-1/3 opacity-10" aria-hidden="true" />
      <div className="relative mx-auto max-w-[1400px] px-5 py-20 md:px-8 md:py-28">
        <Reveal className="max-w-3xl">
          <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-white/70">Sponsorship</p>
          <h2 className="mt-5 font-heading text-[clamp(2.2rem,6vw,5rem)] font-semibold uppercase leading-[0.9] tracking-[-0.04em]">
            Be part of the grid.
          </h2>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-white/85 md:text-lg">
            Help us turn engineering ambition into racing performance.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <ActionLink
              to="/partners"
              hash="enquire"
              className="border border-white bg-white text-ink hover:bg-ink hover:text-white"
            >
              Become a Partner
              <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">
                →
              </span>
            </ActionLink>
            <ActionLink to="/contact" variant="ghost" className="border-white/40">
              Contact the Team
            </ActionLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}