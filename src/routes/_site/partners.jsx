import { createFileRoute } from "@tanstack/react-router";
import PageHeader from "@/components/site/PageHeader";
import Reveal from "@/components/site/Reveal";
import SectionLabel from "@/components/site/SectionLabel";
import EmptyState from "@/components/site/EmptyState";
import { PartnerLogo } from "@/components/partners/TierCard";
import SponsorForm from "@/components/partners/SponsorForm";
import PartnershipPackages from "@/components/partners/PartnershipPackages";
import BudgetBreakdown from "@/components/partners/BudgetBreakdown";
import SupportOurJourney from "@/components/partners/SupportOurJourney";
import { useCollection } from "@/hooks/useCollection";
import { DEFAULT_WHY_PARTNER } from "@/lib/defaults";
import { IMAGES } from "@/lib/brand";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/_site/partners")({
  head: () =>
    pageMeta({
      title: "Partners & Sponsorship — Enjaz Racers STEM Racing Dubai",
      description:
        "Partner with Enjaz Racers, a STEM Racing team in Dubai. Four sponsorship packages from AED 350, with a published AED 5,000 programme budget and national-level visibility.",
      path: "/partners",
    }),
  component: PartnersPage,
});

function PartnersPage() {
  const partners = useCollection("Partner", { sort: "order", filter: { published: true } });

  return (
    <>
      <PageHeader
        eyebrow="Partners & Sponsorship"
        title="Your brand. Our drive."
        description="Partner with Enjaz Racers and become part of a journey driven by engineering, innovation, and ambition."
        image={IMAGES.race}
        path="/partners"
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

      <PartnershipPackages />

      <BudgetBreakdown />

      <SupportOurJourney />

      <section className="border-t border-ink/10 bg-white py-20 md:py-28">
        <div className="mx-auto max-w-[1400px] px-5 md:px-8">
          <Reveal>
            <SectionLabel>Our partners / 05</SectionLabel>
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
              <SectionLabel tone="dark">Become a partner / 06</SectionLabel>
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