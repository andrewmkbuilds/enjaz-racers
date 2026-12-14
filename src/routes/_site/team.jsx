import { createFileRoute } from "@tanstack/react-router";
import PageHeader from "@/components/site/PageHeader";
import Reveal from "@/components/site/Reveal";
import SectionLabel from "@/components/site/SectionLabel";
import TeamProfile from "@/components/team/TeamProfile";
import OfficialRecognition from "@/components/team/OfficialRecognition";
import EmptyState from "@/components/site/EmptyState";
import ActionLink from "@/components/site/ActionLink";
import { useCollection } from "@/hooks/useCollection";
import { IMAGES } from "@/lib/brand";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/_site/team")({
  head: () =>
    pageMeta({
      title: "The Team — Enjaz Racers STEM Racing, Dubai",
      description:
        "Enjaz Racers is a student STEM Racing team from The Indian High School, Dubai. Meet the five students representing their school in STEM Racing.",
      path: "/team",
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
        description="Five students of The Indian High School, Oud Metha, working to the same brief — because a racing car is only ever the product of a functioning team."
        image={IMAGES.workshop}
        path="/team"
        meta={["The Indian High School, Dubai", "Oud Metha", "STEM Racing 2026"]}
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
              <p className="max-w-sm text-sm leading-relaxed text-ink/70">
                Profiles are published only once verified by the team. Each member owns a real
                deliverable within the project.
              </p>
            </Reveal>
          </div>

          <Reveal delay={80} className="mt-10">
            <div className="flex flex-col gap-6 border border-ink/10 bg-white p-6 md:flex-row md:items-center md:justify-between md:p-8">
              <div className="flex items-start gap-4">
                <span className="mt-2 h-2 w-2 shrink-0 bg-signal" aria-hidden="true" />
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-ink/70">
                    Representing
                  </p>
                  <p className="mt-2 font-heading text-xl font-semibold uppercase leading-tight tracking-tight text-ink md:text-2xl">
                    The Indian High School, Dubai
                  </p>
                  <p className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-ink/65">
                    Oud Metha, Dubai, UAE
                  </p>
                </div>
              </div>
              <p className="max-w-sm text-sm leading-relaxed text-ink/70">
                All five members of Enjaz Racers are students of The Indian High School, Oud Metha,
                representing their school through STEM Racing.
              </p>
            </div>
          </Reveal>

          <OfficialRecognition />

          <div className="mt-12">
            {loading ? (
              <div className="grid gap-px bg-ink/10 sm:grid-cols-2 lg:grid-cols-3">
                {[0, 1, 2].map((index) => (
                  <div key={index} className="animate-pulse bg-white">
                    <div className="aspect-[4/3] bg-ink/15" />
                    <div className="space-y-3 p-6">
                      <div className="h-6 w-2/3 bg-ink/10" />
                      <div className="h-3 w-1/3 bg-ink/10" />
                      <div className="h-3 w-full bg-ink/10" />
                    </div>
                  </div>
                ))}
              </div>
            ) : members.length > 0 ? (
              <div className="grid gap-px bg-ink/10 sm:grid-cols-2 lg:grid-cols-3">
                {members.map((member, index) => (
                  <Reveal key={member.id} delay={index * 40} className="h-full">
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
                <p className="mt-2 text-sm leading-relaxed text-white/70">{item.body}</p>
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