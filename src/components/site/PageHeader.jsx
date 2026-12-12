import { Image } from "@/components/ui/image";
import { IMAGES } from "@/lib/brand";
import RuneMark from "@/components/site/RuneMark";

export default function PageHeader({ eyebrow, title, description, image = IMAGES.garage, meta }) {
  return (
    <section className="relative isolate overflow-hidden bg-ink pt-32 text-white md:pt-40">
      <Image
        src={image}
        alt=""
        className="absolute inset-0 h-full w-full opacity-40"
        fittingType="fill"
        focalPointX={0.5}
        focalPointY={0.4}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/85 to-ink/70" aria-hidden="true" />
      <span className="absolute inset-x-0 bottom-0 h-px bg-signal/60" aria-hidden="true" />
      <RuneMark
        className="pointer-events-none absolute right-8 top-1/2 hidden -translate-y-1/2 text-signal/30 xl:flex"
        runeClassName="h-14 w-14"
      />

      <div className="relative mx-auto max-w-[1400px] px-5 pb-16 md:px-8 md:pb-24">
        <div className="flex items-center gap-2.5">
          <span className="h-px w-4 bg-signal" aria-hidden="true" />
          <span className="h-px w-6 bg-brand" aria-hidden="true" />
          <span className="ml-1.5 font-mono text-[11px] uppercase tracking-[0.26em] text-white/60">{eyebrow}</span>
        </div>

        <h1 className="mt-6 max-w-4xl font-heading text-[clamp(2.2rem,6vw,5rem)] font-semibold uppercase leading-[0.92] tracking-[-0.04em]">
          {title}
        </h1>

        {description ? (
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/65 md:text-lg">{description}</p>
        ) : null}

        {meta ? (
          <div className="mt-10 flex flex-wrap gap-x-10 gap-y-3 border-t border-white/15 pt-5">
            {meta.map((item) => (
              <span key={item} className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/45">
                {item}
              </span>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}