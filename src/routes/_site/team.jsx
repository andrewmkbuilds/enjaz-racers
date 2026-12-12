import { createFileRoute } from "@tanstack/react-router";
import PageHeader from "@/components/site/PageHeader";
import Reveal from "@/components/site/Reveal";
import SectionLabel from "@/components/site/SectionLabel";
import TeamProfile from "@/components/team/TeamProfile";
import EmptyState from "@/components/site/EmptyState";
import ActionLink from "@/components/site/ActionLink";
import { useCollection } from "@/hooks/useCollection";
import { IMAGES } from "@/lib/brand";

export const Route = createFileRoute("/_site/team")({
  head: () => ({
    meta: [
      { title: "The Team — Enjaz Racers" },
      {
        name: "description",
        content: "The engineers, designers and managers behind Enjaz Racers, a STEM Racing team in Dubai.",
      },
      { property: "og:title", content: "The Team — Enjaz Racers" },
      { property: "og:description", content: "One team. One direction. Meet Enjaz Racers." },
    ],
  }),
  component: TeamPage,
});

const DISCIPLINES = [
  { title: "Design & CAD", body: "Vehicle geometry, assemblies and the digital model of the car." },
  { title: "Aerodynamics", body: "Body shape, airflow and drag, developed against the regulations." },
  { title: "Manufacturing", body: "Machining, finishing and assembly to the drawings." },
  { title: "Management", body: "Resource planning, scheduling, documentation and partnership." },
];

function TeamPage() {
  const { items, loading } = useCollection("TeamMember", { sort: "order", filter: { published: true } });
  const members = items;

  return (
    <>
      <PageHeader
        eyebrow="The Team / Enjaz Racers"
        title="One team. One direction."
        description="Designers, engineers, manufacturers and managers working to the same brief — because a racing car is only ever the product of a functioning team."
        image={IMAGES.workshop}
        meta={["Dubai, UAE", "STEM Racing", "2026 Programme"]}
      />

      <section className="bg-paper py-20 md:py-28">
        <div className="mx-auto max-w-[1400px] px-5 md:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <Reveal>
              <SectionLabel>Roster / 01</SectionLabel>
              <h2 className="mt-6 font-heading text-[clamp(1.9rem,4vw,3.2rem)] font-semibold uppercase leading-[0.95] tracking-[-0.03em] text-ink">
                The people behind the car
              </h2>
            </Reveal>
            <Reveal delay={60}>
              <p className="max-w-sm text-sm leading-relaxed text-ink/55">
                Profiles are published only once verified by the team. Each member owns a real
                deliverable within the project.
              </p>
            </Reveal>
          </div>

          <div className="mt-12">
            {loading ? (
              <div className="space-y-3">
                {[0, 1, 2].map((index) => (
                  <div key={index} className="grid animate-pulse gap-px bg-ink/10 md:grid-cols-12">
                    <div className="min-h-[200px] bg-ink/15 md:col-span-4" />
                    <div className="space-y-3 bg-white p-7 md:col-span-8">
                      <div className="h-3 w-10 bg-ink/10" />
                      <div className="h-6 w-1/2 bg-ink/10" />
                      <div className="h-3 w-1/3 bg-ink/10" />
                    </div>
                  </div>
                ))}
              </div>
            ) : members.length > 0 ? (
              <div className="space-y-3">
                {members.map((member, index) => (
                  <Reveal key={member.id} delay={index * 40}>
                    <TeamProfile member={member} index={index} />
                  </Reveal>
                ))}
              </div>
            ) : (
              <EmptyState
                title="Roster being finalised"
                description="Team profiles are published here as they are verified. In the meantime, get in touch if you would like to work with the team."
              />
            )}
          </div>
        </div>
      </section>

      <section className="bg-ink py-20 text-white md:py-24">
        <div className="mx-auto max-w-[1400px] px-5 md:px-8">
          <Reveal>
            <SectionLabel tone="dark">Disciplines / 02</SectionLabel>
            <h2 className="mt-6 max-w-2xl font-heading text-[clamp(1.7rem,3.4vw,2.6rem)] font-semibold uppercase leading-[0.95] tracking-[-0.03em]">
              Every role carries the car
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {DISCIPLINES.map((item, index) => (
              <Reveal key={item.title} delay={index * 60} className="bg-ink p-7">
                <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-brand">
                  0{index + 1}
                </span>
                <h3 className="mt-4 font-heading text-lg font-semibold uppercase tracking-tight">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/55">{item.body}</p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={120} className="mt-12">
            <ActionLink to="/contact" variant="ghost">
              Work with the team
              <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">
                →
              </span>
            </ActionLink>
          </Reveal>
        </div>
      </section>
    </>
  );
}