import { ArrowUpRight, HeartHandshake, Handshake, Landmark } from "lucide-react";
import Reveal from "@/components/site/Reveal";
import SectionLabel from "@/components/site/SectionLabel";

const PLATFORMS = [
  {
    name: "Sponsor.me",
    role: "Fundraising & sponsorship campaign",
    description:
      "Support Enjaz Racers directly through our sponsorship and fundraising campaign.",
    label: "Support our team",
    href: "https://sponsor.me/EnjazRacers",
    icon: HeartHandshake,
    accent: "text-brand",
    border: "hover:border-brand",
  },
  {
    name: "Hack Club Bank",
    role: "Official team fund",
    description:
      "Explore our official team fund and support our STEM Racing journey through Hack Club Bank.",
    label: "View our team fund",
    href: "https://hcb.hackclub.com/enjaz-racers",
    icon: Landmark,
    accent: "text-signal-ink",
    border: "hover:border-signal",
  },
  {
    name: "Sponsoo",
    role: "Sponsorship profile",
    description:
      "Discover our sponsorship profile, explore partnership opportunities and connect with Enjaz Racers to support our motorsport journey.",
    label: "View our sponsorship profile",
    href: "https://www.sponsoo.com/me/p/enjazracers/home",
    icon: Handshake,
    accent: "text-brand-ink",
    border: "hover:border-brand-ink",
  },
];

export default function SupportOurJourney() {
  return (
    <section className="bg-paper py-20 md:py-28">
      <div className="mx-auto max-w-[1400px] px-5 md:px-8">
        <Reveal>
          <SectionLabel>Support our journey / 04</SectionLabel>
          <h2 className="mt-6 max-w-2xl font-heading text-[clamp(1.9rem,4vw,3.2rem)] font-semibold uppercase leading-[0.95] tracking-[-0.03em] text-ink">
            Support our journey
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink/70">
            Your support helps Enjaz Racers develop our competition car, strengthen our engineering
            capabilities and represent IHS Dubai at STEM Racing competitions. Every contribution
            makes a difference.
          </p>
        </Reveal>

        <div className="mt-12 grid items-stretch gap-5 md:grid-cols-3">
          {PLATFORMS.map((platform, index) => {
            const Icon = platform.icon;
            return (
              <Reveal key={platform.name} delay={index * 60} className="h-full">
                <article
                  className={`flex h-full flex-col border border-ink/10 bg-white p-6 transition-all duration-300 hover:-translate-y-0.5 ${platform.border} md:p-7`}
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center border border-ink/10 bg-paper">
                      <Icon className={`h-4 w-4 ${platform.accent}`} aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-heading text-lg font-semibold uppercase tracking-tight text-ink">
                        {platform.name}
                      </h3>
                      <p className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.18em] text-ink/55">
                        {platform.role}
                      </p>
                    </div>
                  </div>

                  <p className="mt-5 flex-1 text-sm leading-relaxed text-ink/70">
                    {platform.description}
                  </p>

                  <a
                    href={platform.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="group mt-7 inline-flex h-11 items-center justify-center gap-2 bg-ink px-5 font-mono text-[10px] uppercase tracking-[0.18em] text-white transition-colors hover:bg-brand"
                  >
                    {platform.label}
                    <ArrowUpRight
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}