import { Check } from "lucide-react";
import Reveal from "@/components/site/Reveal";
import SectionLabel from "@/components/site/SectionLabel";
import { cn } from "@/lib/utils";

const TIERS = [
  {
    name: "RAY",
    amount: 350,
    includes: null,
    adds: [
      "Small logo on the competition car",
      "Appreciation certificate",
      "Email acknowledgement",
    ],
  },
  {
    name: "DAWN",
    amount: 500,
    includes: "RAY",
    adds: ["Medium logo on the competition car", "Social media mention"],
  },
  {
    name: "RISE",
    amount: 750,
    includes: "DAWN",
    adds: ["Dedicated social media recognition"],
  },
  {
    name: "ZENITH",
    amount: 1000,
    includes: "RISE",
    featured: true,
    adds: [
      "Large logo on the competition car",
      "Featured logo on the pit display",
      "Full social media campaign",
      "Website logo in the hero section",
      "Team uniform recognition",
      "Portfolio logo placement",
      "Extensive custom content",
    ],
  },
];

const MATRIX = [
  {
    benefit: "Sponsorship amount",
    values: ["AED 350", "AED 500", "AED 750", "AED 1,000"],
  },
  {
    benefit: "Logo on competition car",
    values: ["Small", "Medium", "Medium", "Large"],
  },
  { benefit: "Logo on pit display", values: ["—", "—", "—", "Featured"] },
  {
    benefit: "Social media recognition",
    values: ["—", "Mention", "Dedicated", "Full campaign"],
  },
  { benefit: "Website logo placement", values: ["—", "—", "—", "Hero section"] },
  { benefit: "Team uniform recognition", values: ["—", "—", "—", "Yes"] },
  { benefit: "Appreciation certificate", values: ["Yes", "Yes", "Yes", "Yes"] },
  { benefit: "Portfolio logo placement", values: ["—", "—", "—", "Yes"] },
  { benefit: "Custom content", values: ["—", "—", "—", "Extensive"] },
  { benefit: "Email acknowledgement", values: ["Yes", "Yes", "Yes", "Yes"] },
];

const formatAED = (value) => `AED ${String(value).replace(/\B(?=(\d{3})+(?!\d))/g, ",")}`;

function BenefitValue({ value }) {
  if (value === "—") {
    return <span className="text-ink/25">—</span>;
  }
  if (value === "Yes") {
    return (
      <span className="inline-flex items-center gap-1.5 text-signal-ink">
        <Check className="h-3.5 w-3.5" aria-hidden="true" />
        <span className="sr-only">Included</span>
      </span>
    );
  }
  return <span>{value}</span>;
}

export default function PartnershipPackages() {
  return (
    <section className="border-y border-ink/10 bg-white py-20 md:py-28">
      <div className="mx-auto max-w-[1400px] px-5 md:px-8">
        <Reveal>
          <SectionLabel>Partnership packages / 02</SectionLabel>
          <h2 className="mt-6 max-w-3xl font-heading text-[clamp(1.9rem,4vw,3.2rem)] font-semibold uppercase leading-[0.95] tracking-[-0.03em] text-ink">
            Drive the future. Fuel innovation.
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink/70">
            Four partnership tiers designed around your goals. Every package builds upon the previous
            tier, with higher levels unlocking additional visibility, recognition and collaboration
            opportunities.
          </p>
        </Reveal>

        <div className="mt-12 grid items-stretch gap-5 md:grid-cols-2 xl:grid-cols-4">
          {TIERS.map((tier, index) => (
            <Reveal key={tier.name} delay={index * 60} className="h-full">
              <article
                className={cn(
                  "relative flex h-full flex-col border p-6 transition-colors duration-300",
                  tier.featured
                    ? "border-brand bg-ink text-white"
                    : "border-ink/10 bg-paper text-ink hover:border-brand/60"
                )}
              >
                {tier.featured ? (
                  <span className="absolute inset-x-0 top-0 h-1 bg-brand" aria-hidden="true" />
                ) : null}

                <div className="flex items-baseline justify-between gap-3">
                  <h3
                    className={cn(
                      "font-heading text-2xl font-semibold uppercase tracking-tight",
                      tier.featured ? "text-white" : "text-ink"
                    )}
                  >
                    {tier.name}
                  </h3>
                  <span
                    className={cn(
                      "font-mono text-[9px] uppercase tracking-[0.22em]",
                      tier.featured ? "text-signal" : "text-ink/45"
                    )}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <p
                  className={cn(
                    "mt-4 font-heading text-3xl font-semibold tracking-tight",
                    tier.featured ? "text-brand" : "text-ink"
                  )}
                >
                  {formatAED(tier.amount)}
                </p>

                <p
                  className={cn(
                    "mt-2 font-mono text-[9px] uppercase leading-relaxed tracking-[0.18em]",
                    tier.featured ? "text-white/60" : "text-ink/55"
                  )}
                >
                  {tier.includes ? `Includes every ${tier.includes} benefit, plus` : "Entry level partnership"}
                </p>

                <ul className="mt-6 flex-1 space-y-2.5">
                  {tier.adds.map((benefit) => (
                    <li key={benefit} className="flex items-start gap-2">
                      <Check
                        className={cn(
                          "mt-0.5 h-3.5 w-3.5 shrink-0",
                          tier.featured ? "text-signal" : "text-signal-ink"
                        )}
                        aria-hidden="true"
                      />
                      <span
                        className={cn(
                          "text-sm leading-snug",
                          tier.featured ? "text-white/85" : "text-ink/75"
                        )}
                      >
                        {benefit}
                      </span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#enquire"
                  className={cn(
                    "mt-7 inline-flex h-10 items-center justify-center px-4 font-mono text-[10px] uppercase tracking-[0.18em] transition-colors",
                    tier.featured
                      ? "bg-brand text-white hover:bg-brand/90"
                      : "border border-ink/20 text-ink hover:border-brand hover:text-brand-ink"
                  )}
                >
                  Enquire about {tier.name}
                </a>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={80} className="mt-14">
          <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-ink/60">
            Full comparison
          </p>
          <div className="mt-4 overflow-x-auto border border-ink/10">
            <table className="w-full min-w-[720px] border-collapse text-left">
              <caption className="sr-only">
                Enjaz Racers partnership tiers and the benefits included in each
              </caption>
              <thead>
                <tr className="border-b border-ink/10 bg-paper">
                  <th scope="col" className="px-4 py-3 font-mono text-[10px] uppercase tracking-[0.18em] text-ink/60">
                    Benefit
                  </th>
                  {TIERS.map((tier) => (
                    <th
                      key={tier.name}
                      scope="col"
                      className="px-4 py-3 text-center font-mono text-[10px] uppercase tracking-[0.18em] text-ink/70"
                    >
                      {tier.name}
                      <span className="mt-1 block font-mono text-[9px] tracking-[0.14em] text-ink/45">
                        {formatAED(tier.amount)}
                      </span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {MATRIX.map((row) => (
                  <tr key={row.benefit} className="border-b border-ink/5 last:border-b-0">
                    <th
                      scope="row"
                      className="px-4 py-3 text-left text-sm font-normal text-ink/80"
                    >
                      {row.benefit}
                    </th>
                    {row.values.map((value, valueIndex) => (
                      <td
                        key={`${row.benefit}-${TIERS[valueIndex].name}`}
                        className="px-4 py-3 text-center font-mono text-[11px] text-ink/75"
                      >
                        <BenefitValue value={value} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>

        <Reveal delay={100} className="mt-14">
          <div className="flex flex-col gap-6 border border-ink/10 bg-paper p-7 md:flex-row md:items-center md:justify-between md:p-9">
            <div>
              <h3 className="font-heading text-xl font-semibold uppercase tracking-tight text-ink md:text-2xl">
                Interested in partnering with Enjaz Racers?
              </h3>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink/70">
                Become part of our journey and help us take innovation, engineering and student
                motorsport further.
              </p>
            </div>
            <a
              href="#enquire"
              className="inline-flex h-11 shrink-0 items-center justify-center bg-brand px-7 font-mono text-[11px] uppercase tracking-[0.2em] text-white transition-colors hover:bg-brand/90"
            >
              Get in touch
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}