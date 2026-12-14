import { createFileRoute } from "@tanstack/react-router";
import { Image } from "@/components/ui/image";
import PageHeader from "@/components/site/PageHeader";
import Reveal from "@/components/site/Reveal";
import SectionLabel from "@/components/site/SectionLabel";
import JourneyTimeline from "@/components/about/JourneyTimeline";
import NationalsJourney from "@/components/about/NationalsJourney";
import ClosingCta from "@/components/home/ClosingCta";
import { useSiteContent } from "@/hooks/useSiteContent";
import { useCollection } from "@/hooks/useCollection";
import { DEFAULT_JOURNEY, DEFAULT_VALUES } from "@/lib/defaults";
import { IMAGES } from "@/lib/brand";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/_site/about")({
  head: () =>
    pageMeta({
      title: "About Enjaz Racers — STEM Racing Team, Dubai",
      description:
        "Who Enjaz Racers are, what the team stands for, and how a Dubai STEM Racing team turned engineering ambition into a car that qualified through Regionals and competed at STEM Racing Nationals 2026.",
      path: "/about",
    }),
  component: AboutPage,
});

function AboutPage() {
  const content = useSiteContent();
  const journey = useCollection("JourneyStage", { sort: "order", filter: { published: true } });
  const stages = journey.items.length > 0 ? journey.items : DEFAULT_JOURNEY;

  return (
    <>
      <PageHeader
        eyebrow="About / Enjaz Racers"
        title="Built on engineering. Driven by ambition."
        description="A STEM Racing team from Dubai with a simple standard: understand the car completely, and let preparation do the talking."
        image={IMAGES.workshop}
        path="/about"
        meta={["Dubai, UAE", "STEM Racing", "Nationals 2026"]}
      />

      <NationalsJourney />

      <section className="bg-paper py-20 md:py-28">
        <div className="mx-auto max-w-[1400px] px-5 md:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <Reveal className="lg:col-span-5">
              <SectionLabel>Who we are / 01</SectionLabel>
              <h2 className="mt-6 font-heading text-[clamp(1.9rem,4vw,3.2rem)] font-semibold uppercase leading-[0.95] tracking-[-0.03em] text-ink">
                More than a racing team.
              </h2>
            </Reveal>
            <Reveal delay={80} className="lg:col-span-7">
              <p className="text-lg leading-relaxed text-ink/80">{content.about_body}</p>
              <div className="mt-8">
                <Image
                  src={IMAGES.garage}
                  alt="Enjaz Racers engineering workshop"
                  className="aspect-[16/9] w-full"
                  fittingType="fill"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-ink py-20 text-white md:py-24">
        <div className="mx-auto max-w-[1400px] px-5 md:px-8">
          <div className="grid gap-px bg-white/10 md:grid-cols-2">
            <Reveal className="bg-ink p-8 md:p-10">
              <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-brand">Mission</span>
              <h3 className="mt-4 font-heading text-2xl font-semibold uppercase tracking-tight md:text-3xl">
                Why we compete
              </h3>
              <p className="mt-4 text-base leading-relaxed text-white/65">{content.mission}</p>
            </Reveal>
            <Reveal delay={80} className="bg-ink p-8 md:p-10">
              <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-brand">Vision</span>
              <h3 className="mt-4 font-heading text-2xl font-semibold uppercase tracking-tight md:text-3xl">
                Where we are going
              </h3>
              <p className="mt-4 text-base leading-relaxed text-white/65">{content.vision}</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-paper py-20 md:py-28">
        <div className="mx-auto max-w-[1400px] px-5 md:px-8">
          <Reveal>
            <SectionLabel>Values / 02</SectionLabel>
            <h2 className="mt-6 max-w-2xl font-heading text-[clamp(1.9rem,4vw,3.2rem)] font-semibold uppercase leading-[0.95] tracking-[-0.03em] text-ink">
              How we work
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-px bg-ink/10 sm:grid-cols-2">
            {DEFAULT_VALUES.map((value, index) => (
              <Reveal key={value.title} delay={index * 60} className="bg-paper p-7 md:p-9">
                <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-brand-ink">
                  0{index + 1}
                </span>
                <h3 className="mt-4 font-heading text-xl font-semibold uppercase tracking-tight text-ink">
                  {value.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/70">{value.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-ink/10 bg-white py-20 md:py-28">
        <div className="mx-auto max-w-[1400px] px-5 md:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-4">
              <SectionLabel>STEM Racing / 03</SectionLabel>
              <h2 className="mt-6 font-heading text-[clamp(1.7rem,3.4vw,2.6rem)] font-semibold uppercase leading-[0.95] tracking-[-0.03em] text-ink">
                What it means to us
              </h2>
            </Reveal>
            <Reveal delay={80} className="lg:col-span-8">
              <div className="space-y-6 text-base leading-relaxed text-ink/70">
                <p>
                  STEM Racing is a design-and-manufacture competition. Teams take a miniature racing
                  car from concept to competition, and are assessed on the engineering behind it as
                  much as the stopwatch.
                </p>
                <p>
                  That means the project is judged in several directions at once: the design and
                  manufacture of the car, the quality of the engineering portfolio, the pit display,
                  the verbal presentation and the racing itself. A fast car with no reasoning behind
                  it does not score. A well-documented car that cannot complete a run does not either.
                </p>
                <p>
                  For us that is the appeal. It rewards teams who can think, build, explain and
                  compete — and it punishes anyone hoping to skip a stage.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-paper py-20 md:py-28">
        <div className="mx-auto max-w-[1400px] px-5 md:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-4">
              <SectionLabel>Our journey / 04</SectionLabel>
              <h2 className="mt-6 font-heading text-[clamp(1.7rem,3.4vw,2.6rem)] font-semibold uppercase leading-[0.95] tracking-[-0.03em] text-ink">
                From brief to grid
              </h2>
              <p className="mt-5 text-sm leading-relaxed text-ink/70">
                Our project runs in five stages. As the team progresses, this timeline is updated
                with verified milestones only.
              </p>
            </Reveal>
            <div className="lg:col-span-8">
              <JourneyTimeline stages={stages} />
            </div>
          </div>
        </div>
      </section>

      <ClosingCta />
    </>
  );
}