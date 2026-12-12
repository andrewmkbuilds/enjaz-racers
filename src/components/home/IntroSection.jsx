import Reveal from "@/components/site/Reveal";
import SectionLabel from "@/components/site/SectionLabel";
import ActionLink from "@/components/site/ActionLink";
import { DEFAULT_VALUES } from "@/lib/defaults";

export default function IntroSection({ content }) {
  return (
    <section className="relative overflow-hidden bg-paper py-20 md:py-28">
      <div className="mx-auto max-w-[1400px] px-5 md:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Reveal>
              <SectionLabel>Introduction / 01</SectionLabel>
              <h2 className="mt-6 max-w-xl font-heading text-[clamp(2rem,4.6vw,3.9rem)] font-semibold uppercase leading-[0.95] tracking-[-0.03em] text-ink">
                {content.intro_headline}
              </h2>
            </Reveal>
          </div>

          <div className="lg:col-span-6 lg:pt-16">
            <Reveal delay={80}>
              <p className="text-lg leading-relaxed text-ink/80">{content.intro_body}</p>
              <p className="mt-5 text-base leading-relaxed text-ink/70">{content.intro_body_secondary}</p>
              <div className="mt-8">
                <ActionLink to="/about" variant="outline">
                  About Enjaz
                  <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">
                    →
                  </span>
                </ActionLink>
              </div>
            </Reveal>
          </div>
        </div>

        <div className="mt-16 grid gap-px border border-ink/10 bg-ink/10 sm:grid-cols-2 lg:grid-cols-4">
          {DEFAULT_VALUES.map((value, index) => (
            <Reveal key={value.title} delay={index * 60} className="bg-paper p-6 md:p-7">
              <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-brand-ink">
                0{index + 1}
              </span>
              <h3 className="mt-4 font-heading text-lg font-semibold uppercase tracking-tight text-ink">
                {value.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/70">{value.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}