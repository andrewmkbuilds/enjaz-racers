import { Image } from "@/components/ui/image";
import { ExternalLink, Instagram, Linkedin, Mail } from "lucide-react";
import RacingSilhouette from "@/components/team/RacingSilhouette";

function initials(name) {
  return (name || "")
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export default function TeamProfile({ member, index }) {
  const classSection = (member.class_section || "").trim();
  const email = (member.email || "").trim();
  const portfolio = (member.portfolio_url || "").trim();
  const quote = (member.quote || "").trim();
  const number = String(index + 1).padStart(2, "0");

  return (
    <article className="group relative flex h-full flex-col overflow-hidden border border-ink/10 bg-white transition-shadow duration-300 hover:shadow-[0_20px_44px_-26px_rgba(8,33,53,0.5)]">
      <div className="relative aspect-[4/3] overflow-hidden bg-ink">
        {member.portrait_url ? (
          <Image
            src={member.portrait_url}
            alt={`${member.name}, Enjaz Racers team member`}
            className="h-full w-full transition-transform duration-700 group-hover:scale-[1.04]"
            fittingType="fill"
          />
        ) : (
          <>
            <RacingSilhouette className="absolute inset-x-0 bottom-8 h-14 w-full text-white/10 transition-transform duration-700 group-hover:-translate-x-2" />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="font-heading text-5xl font-semibold uppercase tracking-tight text-white/20">
                {initials(member.name)}
              </span>
            </div>
          </>
        )}

        <span className="pointer-events-none absolute inset-0" aria-hidden="true">
          <span className="absolute left-0 top-[38%] h-px w-1/3 bg-white/10" />
          <span className="absolute left-0 top-1/2 h-px w-1/2 bg-white/10" />
          <span className="absolute left-0 top-[62%] h-px w-1/4 bg-white/10" />
        </span>

        <span className="absolute left-4 top-3 font-heading text-3xl font-semibold leading-none text-white/25">
          {number}
        </span>

        <span className="absolute right-3 top-3 border border-white/25 px-2 py-1 font-mono text-[9px] uppercase tracking-[0.18em] text-white/75">
          {classSection ? `Class ${classSection}` : member.role}
        </span>

        <span className="absolute bottom-4 right-4 flex items-end gap-[3px]" aria-hidden="true">
          {[10, 18, 8, 14, 6].map((height, barIndex) => (
            <span
              key={barIndex}
              className="w-[3px] bg-signal/70"
              style={{ height: `${height}px` }}
            />
          ))}
        </span>

        <span className="absolute inset-x-0 bottom-0 flex h-1.5" aria-hidden="true">
          <span className="h-full w-2/3 bg-brand" />
          <span className="h-full w-1/3 bg-signal" />
        </span>
      </div>

      <span className="checker-strip block h-1.5 w-full opacity-[0.18]" aria-hidden="true" />

      <div className="flex flex-1 flex-col p-6">
        <p className="font-mono text-[9px] uppercase tracking-[0.26em] text-ink/60">
          Enjaz Racers · STEM Racing 2026
        </p>

        <h3 className="mt-2 min-h-[3.25rem] font-heading text-xl font-semibold uppercase leading-[0.95] tracking-[-0.02em] text-ink">
          {member.name}
        </h3>

        <p className="mt-1 line-clamp-2 min-h-[2.5rem] font-mono text-[10px] uppercase leading-relaxed tracking-[0.18em] text-ink/70">
          {member.role}
        </p>

        <div className="relative mt-4 min-h-[6.5rem] border-l-2 border-brand/60 pl-4">
          <span
            className="absolute -left-[3px] -top-2 font-heading text-2xl leading-none text-brand/30"
            aria-hidden="true"
          >
            &ldquo;
          </span>
          {quote ? (
            <blockquote className="text-sm italic leading-relaxed text-ink/75">{quote}</blockquote>
          ) : (
            <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-ink/30">
              Team profile
            </p>
          )}
        </div>

        <div className="mt-auto flex items-center justify-between gap-3 pt-6">
          {email ? (
            <a
              href={`mailto:${email}`}
              aria-label={`Email ${member.name}`}
              className="group/btn inline-flex h-9 items-center gap-2 border border-ink/15 px-3.5 font-mono text-[10px] uppercase tracking-[0.18em] text-ink/75 transition-colors hover:border-brand hover:text-brand-ink"
            >
              <Mail
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:-translate-y-0.5"
                aria-hidden="true"
              />
              Contact
            </a>
          ) : (
            <span className="h-9" />
          )}

          <span className="flex h-9 items-center gap-3">
            {member.linkedin_url ? (
              <a
                href={member.linkedin_url}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={`${member.name} on LinkedIn`}
                className="flex h-5 w-5 items-center justify-center text-ink/55 transition-colors hover:text-brand-ink"
              >
                <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ) : null}
            {member.instagram_url ? (
              <a
                href={member.instagram_url}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={`${member.name} on Instagram`}
                className="flex h-5 w-5 items-center justify-center text-ink/55 transition-colors hover:text-brand-ink"
              >
                <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ) : null}
            {portfolio ? (
              <a
                href={portfolio}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={`${member.name}'s personal portfolio`}
                className="inline-flex items-center gap-1 font-mono text-[9px] uppercase tracking-[0.14em] text-ink/55 transition-colors hover:text-brand-ink"
              >
                Portfolio
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            ) : null}
          </span>
        </div>
      </div>
    </article>
  );
}