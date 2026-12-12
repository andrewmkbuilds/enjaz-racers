import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, MapPin, Mail, Phone } from "lucide-react";
import PageHeader from "@/components/site/PageHeader";
import Reveal from "@/components/site/Reveal";
import SectionLabel from "@/components/site/SectionLabel";
import ContactForm from "@/components/contact/ContactForm";
import { useSiteContent } from "@/hooks/useSiteContent";
import { IMAGES } from "@/lib/brand";

export const Route = createFileRoute("/_site/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Enjaz Racers" },
      {
        name: "description",
        content:
          "Contact Enjaz Racers, a STEM Racing team based in Dubai, United Arab Emirates. General, sponsorship and collaboration enquiries.",
      },
      { property: "og:title", content: "Contact — Enjaz Racers" },
      { property: "og:description", content: "Get in touch with the Enjaz Racers team in Dubai." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const content = useSiteContent();
  const socials = Array.isArray(content.social_links) ? content.social_links.filter((item) => item?.url) : [];

  return (
    <>
      <PageHeader
        eyebrow="Contact / Enjaz Racers"
        title="Talk to the team."
        description="Sponsorship, collaboration or a straight question about the car — every message reaches the team."
        image={IMAGES.garage}
        meta={["Dubai, UAE", "Sponsorship", "Collaboration"]}
      />

      <section className="bg-paper py-20 md:py-28">
        <div className="mx-auto max-w-[1400px] px-5 md:px-8">
          <div className="grid gap-14 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <SectionLabel>Enquiry / 01</SectionLabel>
              <h2 className="mt-6 font-heading text-[clamp(1.7rem,3.4vw,2.6rem)] font-semibold uppercase leading-[0.95] tracking-[-0.03em] text-ink">
                Send a message
              </h2>
              <p className="mt-4 max-w-lg text-sm leading-relaxed text-ink/70">
                Choose a category so your message reaches the right part of the team.
              </p>
              <div className="mt-8">
                <ContactForm />
              </div>
            </Reveal>

            <Reveal delay={80} className="lg:col-span-5">
              <div className="border border-ink/10 bg-white p-7 md:p-8">
                <SectionLabel>Direct / 02</SectionLabel>

                <ul className="mt-7 space-y-6">
                  <li className="flex gap-4">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-ink" aria-hidden="true" />
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink/65">Base</p>
                      <p className="mt-1 text-sm text-ink/80">{content.location}</p>
                    </div>
                  </li>

                  {content.contact_email ? (
                    <li className="flex gap-4">
                      <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand-ink" aria-hidden="true" />
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink/65">Email</p>
                        <a
                          href={`mailto:${content.contact_email}`}
                          className="mt-1 block break-all text-sm text-ink/80 underline underline-offset-4 transition-colors hover:text-brand-ink"
                        >
                          {content.contact_email}
                        </a>
                      </div>
                    </li>
                  ) : null}

                  {content.contact_phone ? (
                    <li className="flex gap-4">
                      <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand-ink" aria-hidden="true" />
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink/65">Phone</p>
                        <a
                          href={`tel:${content.contact_phone}`}
                          className="mt-1 block text-sm text-ink/80 underline underline-offset-4 transition-colors hover:text-brand-ink"
                        >
                          {content.contact_phone}
                        </a>
                      </div>
                    </li>
                  ) : null}
                </ul>

                {socials.length > 0 ? (
                  <div className="mt-8 border-t border-ink/10 pt-6">
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink/65">Follow</p>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {socials.map((social) => (
                        <li key={social.url}>
                          <a
                            href={social.url}
                            target="_blank"
                            rel="noreferrer noopener"
                            className="flex items-center gap-1 border border-ink/15 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-ink/70 transition-colors hover:border-ink hover:text-ink"
                          >
                            {social.platform}
                            <ArrowUpRight className="h-3 w-3" />
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : (
                  <div className="mt-8 border-t border-ink/10 pt-6">
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink/65">Follow</p>
                    <p className="mt-3 text-sm leading-relaxed text-ink/70">
                      Team social channels are published here once confirmed.
                    </p>
                  </div>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}