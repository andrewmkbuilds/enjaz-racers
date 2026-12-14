import Reveal from "@/components/site/Reveal";
import SectionLabel from "@/components/site/SectionLabel";
import { cn } from "@/lib/utils";

const STEPS = [
  {
    no: "01",
    label: "Regionals",
    detail: "Qualified through the regional stage of STEM Racing.",
    tone: "open",
  },
  {
    no: "02",
    label: "Qualified",
    detail: "Advanced from Regionals to the national competition.",
    tone: "signal",
  },
  {
    no: "03",
    label: "Nationals 2026",
    detail: "Competed at STEM Racing Nationals 2026.",
    tone: "brand",
  },
];

const NODES = {
  open: "border-white/40 bg-ink",
  signal: "border-signal bg-ink",
  brand: "border-brand bg-brand",
};

export default function NationalsJourney() {
  return (
    <section className="relative overflow-hidden bg-ink py-20 text-white md:py-28">
      <span
        className="pointer-events-none absolute -right-24 top-0 h-[420px] w-[420px] rounded-full bg-brand opacity-10 blur-[120px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1400px] px-5 md:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <SectionLabel tone="dark">Achievement / Nationals</SectionLabel>
            <h2 className="mt-6 font-heading text-[clamp(1.9rem,4vw,3.2rem)] font-semibold uppercase leading-[0.95] tracking-[-0.03em]">
              Our journey to Nationals
            </h2>
            <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.24em] text-brand">
              STEM Racing 2026
            </p>
            <div className="mt-8 inline-flex items-center gap-3 border border-white/15 px-4 py-2">
              <span className="h-1.5 w-1.5 bg-signal" aria-hidden="true" />
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/75">
                Beyond the regional stage
              </span>
            </div>
          </Reveal>

          <Reveal delay={80} className="lg:col-span-7">
            <div className="space-y-5 text-base leading-relaxed text-white/70">
              <p>
                Last year, Enjaz Racers qualified through the Regional stage of STEM Racing and
                advanced to compete at <span className="text-white">STEM Racing Nationals 2026</span>.
                That is not a plan or an ambition: the team has already raced at the national level.
              </p>
              <p>
                Nationals raises the standard in every direction — more teams, closer scrutiny of the
                engineering, and a longer, harder day on the track. Competing there gave us something
                the rulebook cannot: a measured picture of where our car, portfolio and presentation
                stand against the best in the country, and a precise list of what to develop next.
              </p>
              <p className="text-white/60">
                We are not claiming a result — we are claiming the step. Regionals are behind us, the
                national stage is part of our record, and everything we build from here is aimed at
                going back stronger.
              </p>
            </div>

            <div className="relative mt-12">
              <span
                className="absolute left-0 right-0 top-[7px] hidden h-px bg-white/20 sm:block"
                aria-hidden="true"
              />
              <ol className="grid gap-8 sm:grid-cols-3 sm:gap-6">
                {STEPS.map((step) => (
                  <li key={step.no} className="relative">
                    <span
                      className={cn(
                        "relative z-10 block h-3.5 w-3.5 border-2",
                        NODES[step.tone]
                      )}
                      aria-hidden="true"
                    />
                    <span className="mt-4 block font-mono text-[10px] uppercase tracking-[0.22em] text-white/55">
                      {step.no} / {step.label}
                    </span>
                    <p className="mt-2 max-w-[230px] text-sm leading-relaxed text-white/70">
                      {step.detail}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}