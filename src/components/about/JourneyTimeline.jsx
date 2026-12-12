import Reveal from "@/components/site/Reveal";

export default function JourneyTimeline({ stages }) {
  return (
    <div className="relative">
      <span className="absolute left-[7px] top-2 hidden h-[calc(100%-1rem)] w-px bg-ink/15 sm:block" aria-hidden="true" />

      <ol className="space-y-10">
        {stages.map((stage, index) => (
          <Reveal as="li" key={`${stage.title}-${index}`} delay={index * 50} className="relative sm:pl-10">
            <span
              className="absolute left-0 top-1.5 hidden h-3.5 w-3.5 border-2 border-brand bg-paper sm:block"
              aria-hidden="true"
            />
            <div className="flex flex-wrap items-baseline gap-3">
              <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-brand-ink">
                Stage {String(index + 1).padStart(2, "0")}
              </span>
              {stage.stage_label ? (
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink/65">
                  {stage.stage_label}
                </span>
              ) : null}
            </div>
            <h3 className="mt-2 font-heading text-xl font-semibold uppercase tracking-tight text-ink md:text-2xl">
              {stage.title}
            </h3>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink/70 md:text-base">{stage.description}</p>
          </Reveal>
        ))}
      </ol>
    </div>
  );
}