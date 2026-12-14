import { createFileRoute } from "@tanstack/react-router";
import Hero from "@/components/home/Hero";
import Marquee from "@/components/site/Marquee";
import IntroSection from "@/components/home/IntroSection";
import NationalsStrip from "@/components/home/NationalsStrip";
import EngineeringTeaser from "@/components/home/EngineeringTeaser";
import PhotoGallery from "@/components/gallery/PhotoGallery";
import TeamTeaser from "@/components/home/TeamTeaser";
import PartnersTeaser from "@/components/home/PartnersTeaser";
import ClosingCta from "@/components/home/ClosingCta";
import { useSiteContent } from "@/hooks/useSiteContent";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/_site/")({
  head: () =>
    pageMeta({
      title: "Enjaz Racers — STEM Racing Team in Dubai, UAE",
      description:
        "Enjaz Racers is a STEM Racing team in Dubai, UAE. Design, engineering, manufacturing and racing — a student motorsport team that qualified through Regionals and competed at STEM Racing Nationals 2026.",
      path: "/",
    }),
  component: HomePage,
});

function HomePage() {
  const content = useSiteContent();

  return (
    <>
      <Hero content={content} />
      <Marquee
        items={[
          "Engineering",
          "Aerodynamics",
          "CAD & Simulation",
          "Manufacturing",
          "Testing",
          "Race Preparation",
          "Dubai, UAE",
        ]}
      />
      <IntroSection content={content} />
      <NationalsStrip />
      <EngineeringTeaser />
      <PhotoGallery />
      <TeamTeaser />
      <PartnersTeaser />
      <ClosingCta />
    </>
  );
}