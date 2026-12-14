import { Image } from "@/components/ui/image";
import { Check } from "lucide-react";
import TiltCard from "@/components/motion/TiltCard";
import { cn } from "@/lib/utils";

export default function TierCard({ tier, index }) {
  const featured = Boolean(tier.featured);
  const benefits = Array.isArray(tier.benefits) ? tier.benefits.filter(Boolean) : [];

  return (
    <TiltCard className="h-full">
      <article
        className={cn(
          "group relative flex h-full flex-col overflow-hidden border transition-colors duration-300",
          featured
            ? "border-brand/50 bg-ink text-white shadow-[0_30px_70px_-40px_rgba(8,33,53,0.85)]"
            : "border-ink/12 bg-white text-ink hover:border-ink/25"
        )}
      >
        <span
          aria-hidden="true"
          className={cn("absolute inset-x-0 top-0 h-[3px]", featured ? "bg-brand" : "bg-ink/10")}
        />
        {featured ? (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-20 h-44 w-44 rounded-full bg-brand/25 blur-3xl"
          />
        ) : null}

        <div className="relative p-7">
          <div className="flex items-center justify-between gap-3">
            <span
              className={cn(
                "font-mono text-[10px] uppercase tracking-[0.24em]",
                featured ? "text-white/60" : "text-ink/60"
              )}
            >
              Tier {String(index + 1).padStart(2, "0")}
            </span>
            {featured ? (
              <span className="bg-brand px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.18em] text-white">
                Lead partner
              </span>
            ) : null}
          </div>

          <h3 className="mt-5 font-heading text-[1.35rem] font-semibold uppercase leading-tight tracking-tight">
            {tier.name}
          </h3>

          {tier.tagline ? (
            <p
              className={cn(
                "mt-2 font-mono text-[10px] uppercase tracking-[0.22em]",
                featured ? "text-signal" : "text-brand-ink"
              )}
            >
              {tier.tagline}
            </p>
          ) : null}

          {tier.amount_label ? (
            <div
              className={cn(
                "mt-6 flex items-baseline gap-2 border-y py-4",
                featured ? "border-white/15" : "border-ink/10"
              )}
            >
              <span
                className={cn(
                  "font-mono text-[9px] uppercase tracking-[0.2em]",
                  featured ? "text-white/55" : "text-ink/55"
                )}
              >
                from
              </span>
              <span className="font-heading text-[2rem] font-semibold leading-none tracking-[-0.02em]">
                {tier.amount_label}
              </span>
            </div>
          ) : null}

          {tier.description ? (
            <p className={cn("mt-5 text-sm leading-relaxed", featured ? "text-white/70" : "text-ink/70")}>
              {tier.description}
            </p>
          ) : null}
        </div>

        {benefits.length > 0 ? (
          <div
            className={cn(
              "relative mt-auto border-t px-7 pb-7 pt-6",
              featured ? "border-white/15 bg-white/[0.05]" : "border-ink/10 bg-paper/70"
            )}
          >
            <div className="flex items-center justify-between gap-3">
              <span
                className={cn(
                  "font-mono text-[10px] uppercase tracking-[0.24em]",
                  featured ? "text-white/60" : "text-ink/60"
                )}
              >
                Includes
              </span>
              <span
                className={cn(
                  "font-mono text-[10px] tabular-nums",
                  featured ? "text-signal" : "text-signal-ink"
                )}
              >
                {String(benefits.length).padStart(2, "0")}
              </span>
            </div>

            <ul className="mt-5 space-y-3.5">
              {benefits.map((benefit) => (
                <li
                  key={benefit}
                  className={cn(
                    "flex gap-3 text-[13px] leading-relaxed",
                    featured ? "text-white/80" : "text-ink/75"
                  )}
                >
                  <span
                    className={cn(
                      "mt-[2px] flex h-4 w-4 shrink-0 items-center justify-center border",
                      featured ? "border-signal/70 text-signal" : "border-signal-ink/35 text-signal-ink"
                    )}
                  >
                    <Check className="h-2.5 w-2.5" strokeWidth={3.5} aria-hidden="true" />
                  </span>
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>

            <a
              href="#enquire"
              className={cn(
                "mt-6 inline-flex items-center gap-2 border-t pt-4 font-mono text-[10px] uppercase tracking-[0.2em] transition-colors duration-200",
                featured
                  ? "border-white/15 text-white hover:text-signal"
                  : "border-ink/10 text-ink/70 hover:text-brand-ink"
              )}
            >
              Enquire about this tier
              <span
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-1"
              >
                →
              </span>
            </a>
          </div>
        ) : null}
      </article>
    </TiltCard>
  );
}

export function PartnerLogo({ partner }) {
  const content = partner.logo_url ? (
    <Image src={partner.logo_url} alt={partner.name} className="h-16 w-full max-w-[180px]" fittingType="fit" />
  ) : (
    <span className="font-heading text-base font-semibold uppercase tracking-tight text-ink/70">
      {partner.name}
    </span>
  );

  const inner = (
    <div className="flex h-28 flex-col items-center justify-center gap-3 border border-ink/10 bg-white px-4 transition-colors duration-300 group-hover:border-brand">
      {content}
      <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-ink/70">
        {partner.tier ? `${partner.tier} partner` : "Partner"}
      </span>
    </div>
  );

  if (partner.website_url) {
    return (
      <a
        href={partner.website_url}
        target="_blank"
        rel="noreferrer noopener"
        className="group block"
        aria-label={`${partner.name} website`}
      >
        {inner}
      </a>
    );
  }

  return <div className="group">{inner}</div>;
}