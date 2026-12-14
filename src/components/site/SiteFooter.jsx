import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { LOGO_WIDE, NAV_LINKS } from "@/lib/brand";
import RuneMark from "@/components/site/RuneMark";
import NewsletterForm from "@/components/site/NewsletterForm";

const ENGINEERING_LINKS = [
  { label: "Concept & Research", to: "/engineering" },
  { label: "Aerodynamics", to: "/engineering" },
  { label: "CAD & Simulation", to: "/engineering" },
  { label: "Manufacturing", to: "/engineering" },
];

export default function SiteFooter({ content }) {
  const socials = Array.isArray(content?.social_links) ? content.social_links.filter((s) => s?.url) : [];
  const year = 2026;

  return (
    <footer className="relative overflow-hidden bg-ink text-white">
      <div className="checker-strip h-2 w-full opacity-90" aria-hidden="true" />
      <div className="h-px w-full bg-signal/60" aria-hidden="true" />

      <div className="mx-auto max-w-[1400px] px-5 py-16 md:px-8 md:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-4">
              <img src={LOGO_WIDE} alt="Enjaz Racers" className="h-10 w-auto md:h-12" width="220" height="68" />
              <RuneMark className="text-signal/80" runeClassName="h-5 w-5" />
            </div>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/60">{content?.footer_description}</p>
            <p className="mt-4 font-mono text-[10px] uppercase leading-relaxed tracking-[0.2em] text-white/60">
              Representing The Indian High School, Oud Metha, Dubai
            </p>

            <div className="mt-8">
              <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-white/65">
                <span className="mr-2 inline-block h-1 w-1 bg-signal align-middle" aria-hidden="true" />
                Sponsorship
              </p>
              <Link
                to="/partners"
                hash="enquire"
                className="group mt-3 inline-flex items-center gap-2 bg-brand px-5 py-3 font-mono text-[10px] uppercase tracking-[0.2em] text-white transition-colors hover:bg-brand/90"
              >
                Become a Partner
                <ArrowUpRight className="icon-nudge h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="mt-8">
              <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-white/65">
                <span className="mr-2 inline-block h-1 w-1 bg-signal align-middle" aria-hidden="true" />
                Newsletter
              </p>
              <NewsletterForm />
            </div>
          </div>

          <div className="lg:col-span-2">
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-white/65">
              <span className="mr-2 inline-block h-1 w-1 bg-signal align-middle" aria-hidden="true" />
              Navigate
            </p>
            <ul className="mt-4 space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-white/70 transition-colors hover:text-brand"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-white/65">
              <span className="mr-2 inline-block h-1 w-1 bg-signal align-middle" aria-hidden="true" />
              Engineering
            </p>
            <ul className="mt-4 space-y-3">
              {ENGINEERING_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-sm text-white/70 transition-colors hover:text-brand"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-white/65">
              <span className="mr-2 inline-block h-1 w-1 bg-signal align-middle" aria-hidden="true" />
              Contact
            </p>
            <div className="mt-4 space-y-3 text-sm text-white/70">
              <p>{content?.location}</p>
              {content?.contact_email ? (
                <a href={`mailto:${content.contact_email}`} className="block transition-colors hover:text-brand">
                  {content.contact_email}
                </a>
              ) : null}
              {content?.contact_phone ? (
                <a href={`tel:${content.contact_phone}`} className="block transition-colors hover:text-brand">
                  {content.contact_phone}
                </a>
              ) : null}
              <Link to="/contact" className="inline-block text-white/70 underline underline-offset-4 transition-colors hover:text-brand">
                Contact the team
              </Link>
            </div>

            {socials.length > 0 && (
              <ul className="mt-6 flex flex-wrap gap-2">
                {socials.map((social) => (
                  <li key={social.url}>
                    <a
                      href={social.url}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="group flex items-center gap-1 border border-white/40 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-white/70 transition-colors hover:border-signal hover:text-signal"
                    >
                      {social.platform}
                      <ArrowUpRight className="icon-nudge h-3 w-3" />
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-6 md:flex-row md:items-center md:justify-between">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/65">
            © {year} Enjaz Racers. All rights reserved.
          </p>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/65">
            Dubai · United Arab Emirates · STEM Racing
          </p>
        </div>
      </div>

      <div className="relative h-16 overflow-hidden" aria-hidden="true">
        <div className="absolute inset-0 flex items-center justify-end pr-8">
          <span className="clip-arrow h-16 w-40 bg-brand/15" />
        </div>
      </div>
    </footer>
  );
}