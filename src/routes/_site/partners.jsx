import { createFileRoute } from "@tanstack/react-router";
import PageHeader from "@/components/site/PageHeader";
import Reveal from "@/components/site/Reveal";
import SectionLabel from "@/components/site/SectionLabel";
import ActionLink from "@/components/site/ActionLink";
import EmptyState from "@/components/site/EmptyState";
import TierCard, { PartnerLogo } from "@/components/partners/TierCard";
import SponsorForm from "@/components/partners/SponsorForm";
import { useCollection } from "@/hooks/useCollection";
import { DEFAULT_TIERS, DEFAULT_WHY_PARTNER } from "@/lib/defaults";
import { IMAGES } from "@/lib/brand";

export const Route = createFileRoute("/_site/partners")({
  head: () => ({
    meta: [
      { title: "Partners & Sponsorship — Enjaz Racers" },
      {
        name: "description",
        content:
          "Partner with Enjaz Racers, a STEM Racing team in Dubai. Sponsorship tiers from AED 1,000, with brand visibility, STEM association and engineering exposure.",
      },
      { property: "og:title", content: "Your brand. Our drive. — Enjaz Racers" },
      {
        property: "og:description",
        content: "Partner with a STEM Racing team driven by engineering, innovation and ambition.",
      },
    ],
  }),
  component: PartnersPage,
});

function PartnersPage() {
  const tiers = useCollection("SponsorshipTier", { sort: "order" });
  const partners = useCollection("Partner", { sort: "order", filter: { published: true } });

  const tierList = tiers.items.length > 0 ? tiers.items : DEFAULT_TIERS;

  return (
    <>
      <PageHeader
        eyebrow="Partners & Sponsorship"
        title="Your brand. Our drive."
        description="Partner with Enjaz Racers and become part of a journey driven by engineering, innovation, and ambition."
        image={IMAGES.race}
        meta={["Dubai, UAE", "STEM Racing", "Sponsorship 2026"]}
      />

      <section className="bg-paper py-20 md:py-28">
        <div className="mx-auto max-w-[1400px] px-5 md:px-8">
          <Reveal>
            <SectionLabel>Why partner / 01</SectionLabel>
            <h2 className="mt-6 max-w-2xl font-heading text-[clamp(1.9rem,4vw,3.2rem)] font-semibold uppercase leading-[0.95] tracking-[-0.03em] text-ink">
              What a partnership delivers
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-px bg-ink/10 sm:grid-cols-2 lg:grid-cols-3">
            {DEFAULT_WHY_PARTNER.map((item, index) => (
              <Reveal key={item.title} delay={index * 50} className="bg-paper p-7 md:p-8">
                <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-brand-ink">
                  0{index + 1}
                </span>
                <h3 className="mt-4 font-heading text-lg font-semibold uppercase tracking-tight text-ink">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/70">{item.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-ink/10 bg-white py-20 md:py-28">
        <div className="mx-auto max-w-[1400px] px-5 md:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <Reveal>
              <SectionLabel>Opportunities / 02</SectionLabel>
              <h2 className="mt-6 font-heading text-[clamp(1.9rem,4vw,3.2rem)] font-semibold uppercase leading-[0.95] tracking-[-0.03em] text-ink">
                Partnership tiers
              </h2>
            </Reveal>
            <Reveal delay={60}>
              <p className="max-w-sm text-sm leading-relaxed text-ink/70">
                These are starting amounts, not fixed packages. Every partnership is shaped around
                what the partner wants to achieve.
              </p>
            </Reveal>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {tierList.map((tier, index) => (
              <Reveal key={tier.id || tier.name} delay={index * 60} className="h-full">
                <TierCard tier={tier} index={index} />
              </Reveal>
            ))}
          </div>

          <Reveal delay={100} className="mt-10">
            <ActionLink to="/partners" hash="enquire">
              Request the sponsorship proposal
              <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">
                →
              </span>
            </ActionLink>
          </Reveal>
        </div>
      </section>

      <section className="bg-paper py-20 md:py-28">
        <div className="mx-auto max-w-[1400px] px-5 md:px-8">
          <Reveal>
            <SectionLabel>Our partners / 03</SectionLabel>
            <h2 className="mt-6 font-heading text-[clamp(1.7rem,3.4vw,2.6rem)] font-semibold uppercase leading-[0.95] tracking-[-0.03em] text-ink">
              Powered by partners
            </h2>
          </Reveal>

          <div className="mt-10">
            {partners.loading ? (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {[0, 1, 2, 3].map((index) => (
                  <div key={index} className="h-28 animate-pulse border border-ink/10 bg-white" />
                ))}
              </div>
            ) : partners.items.length > 0 ? (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {partners.items.map((partner) => (
                  <PartnerLogo key={partner.id} partner={partner} />
                ))}
              </div>
            ) : (
              <EmptyState
                title="Partnerships open"
                description="Partner logos appear here once a partnership is confirmed. Enjaz Racers does not display unconfirmed sponsors."
              />
            )}
          </div>
        </div>
      </section>

      <section id="enquire" className="scroll-mt-24 bg-ink py-20 text-white md:py-28">
        <div className="mx-auto max-w-[1400px] px-5 md:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <SectionLabel tone="dark">Become a partner / 04</SectionLabel>
              <h2 className="mt-6 font-heading text-[clamp(1.9rem,4vw,3.2rem)] font-semibold uppercase leading-[0.95] tracking-[-0.03em]">
                Start the conversation
              </h2>
              <p className="mt-5 max-w-md text-base leading-relaxed text-white/75">
                Tell us about your organisation and what you would like from a partnership. We will
                respond with the sponsorship proposal and the options that fit.
              </p>

              <dl className="mt-10 space-y-5 border-t border-white/15 pt-6">
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/65">
                    Response
                  </dt>
                  <dd className="mt-1 text-sm text-white/70">Every enquiry is read by the team.</dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/65">
                    Flexibility
                  </dt>
                  <dd className="mt-1 text-sm text-white/70">
                    Financial and in-kind support are both welcome.
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/65">
                    Location
                  </dt>
                  <dd className="mt-1 text-sm text-white/70">Dubai, United Arab Emirates</dd>
                </div>
              </dl>
            </Reveal>

            <Reveal delay={80} className="lg:col-span-7">
              <SponsorForm />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}