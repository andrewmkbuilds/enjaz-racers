import { Image } from "@/components/ui/image";
import { Instagram, Linkedin } from "lucide-react";
import { cn } from "@/lib/utils";
import RuneMark from "@/components/site/RuneMark";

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
  const flip = index % 2 === 1;

  return (
    <article className="grid gap-px bg-ink/10 md:grid-cols-12">
      <div
        className={cn(
          "relative min-h-[320px] overflow-hidden bg-ink md:col-span-4 md:min-h-[380px]",
          flip && "md:order-2"
        )}
      >
        {member.portrait_url ? (
          <div className="absolute inset-0">
            <Image
              src={member.portrait_url}
              alt={`${member.name}, ${member.role}`}
              className="h-full w-full"
              fittingType="fill"
            />
          </div>
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
            <span className="font-heading text-5xl font-semibold uppercase tracking-tight text-white/15">
              {initials(member.name)}
            </span>
            <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-white/60">
              {member.role}
            </span>
          </div>
        )}

        <RuneMark
          className="pointer-events-none absolute right-4 top-4 text-signal/30"
          runeClassName="h-5 w-5"
        />

        <span className="absolute inset-x-0 bottom-0 flex h-1" aria-hidden="true">
          <span className="h-full w-2/3 bg-brand" />
          <span className="h-full w-1/3 bg-signal" />
        </span>
      </div>

      <div
        className={cn(
          "flex flex-col justify-between gap-6 bg-paper p-7 md:col-span-8 md:p-10",
          flip && "md:order-1"
        )}
      >
        <div>
          <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <span className="font-mono text-[11px] tracking-[0.24em] text-brand-ink">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3 className="font-heading text-[clamp(1.7rem,3.6vw,2.6rem)] font-semibold uppercase leading-[0.92] tracking-[-0.03em] text-ink">
              {member.name}
            </h3>
          </div>
          <p className="mt-3 font-mono text-[10px] uppercase leading-relaxed tracking-[0.2em] text-ink/70">
            {member.role}
          </p>
          {member.bio ? (
            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-ink/65">{member.bio}</p>
          ) : (
            <p className="mt-5 max-w-2xl text-sm italic leading-relaxed text-ink/70">
              Biography coming soon.
            </p>
          )}
        </div>

        <div className="flex items-center justify-between gap-4">
          <span className="font-mono text-[9px] uppercase tracking-[0.26em] text-ink/70">
            Enjaz Racers · Roster
          </span>
          {(member.linkedin_url || member.instagram_url) && (
            <div className="flex gap-2">
              {member.linkedin_url ? (
                <a
                  href={member.linkedin_url}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={`${member.name} on LinkedIn`}
                  className="flex h-9 w-9 items-center justify-center border border-ink/15 text-ink/70 transition-colors hover:border-ink hover:text-ink"
                >
                  <Linkedin className="h-3.5 w-3.5" />
                </a>
              ) : null}
              {member.instagram_url ? (
                <a
                  href={member.instagram_url}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={`${member.name} on Instagram`}
                  className="flex h-9 w-9 items-center justify-center border border-ink/15 text-ink/70 transition-colors hover:border-ink hover:text-ink"
                >
                  <Instagram className="h-3.5 w-3.5" />
                </a>
              ) : null}
            </div>
          )}
        </div>
      </div>
    </article>
  );
}