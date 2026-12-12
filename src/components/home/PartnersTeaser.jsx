import Reveal from "@/components/site/Reveal";
import SectionLabel from "@/components/site/SectionLabel";
import ActionLink from "@/components/site/ActionLink";
import { useCollection } from "@/hooks/useCollection";
import { DEFAULT_TIERS } from "@/lib/defaults";

export default function PartnersTeaser() {
  const { items } = useCollection("SponsorshipTier", { sort: "order", limit: 4 });
  const tiers = items.length > 0 ? items.slice(0, 4) : DEFAULT_TIERS;

  return (
    <section className="border-t border-ink/10 bg-paper py-20 md:py-28">
      <div className="mx-auto max-w-[1400px] px-5 md:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <SectionLabel>Partners / 04</SectionLabel>
            <h2 className="mt-6 font-heading text-[clamp(2rem,4.6vw,3.9rem)] font-semibold uppercase leading-[0.95] tracking-[-0.03em] text-ink">
              Powered by partners.
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-ink/65">
              Behind every part on the car is an organisation that chose to back engineering talent.
              Partnership is how a team like ours competes.
            </p>
            <div className="mt-8">
              <ActionLink to="/partners">
                Partner With Us
                <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">
                  →
                </span>
              </ActionLink>
            </div>
          </Reveal>

          <div className="lg:col-span-7">
            <ul className="grid gap-px bg-ink/10 sm:grid-cols-2">
              {tiers.map((tier, index) => (
                <Reveal
                  as="li"
                  key={tier.name}
                  delay={index * 60}
                  className="flex flex-col justify-between bg-paper p-6 md:p-7"
                >
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-heading text-lg font-semibold uppercase tracking-tight text-ink">
                      {tier.name}
                    </h3>
                    <span className="font-mono text-[11px] tracking-[0.12em] text-brand-ink">{tier.amount_label}</span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-ink/70">{tier.tagline}</p>
                </Reveal>
              ))}
            </ul>
            <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.2em] text-ink/65">
              Starting amounts — packages are shaped around each partner
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}