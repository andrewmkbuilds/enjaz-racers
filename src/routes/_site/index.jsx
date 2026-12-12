import { createFileRoute } from "@tanstack/react-router";
import Hero from "@/components/home/Hero";
import Marquee from "@/components/site/Marquee";
import IntroSection from "@/components/home/IntroSection";
import EngineeringTeaser from "@/components/home/EngineeringTeaser";
import PhotoGallery from "@/components/gallery/PhotoGallery";
import TeamTeaser from "@/components/home/TeamTeaser";
import PartnersTeaser from "@/components/home/PartnersTeaser";
import ClosingCta from "@/components/home/ClosingCta";
import { useSiteContent } from "@/hooks/useSiteContent";

export const Route = createFileRoute("/_site/")({
  head: () => ({
    meta: [
      { title: "Enjaz Racers — STEM Racing Team, Dubai" },
      {
        name: "description",
        content:
          "Enjaz Racers is a STEM Racing team based in Dubai, UAE. Engineering, design, manufacturing and racing — built to outpace expectations.",
      },
      { property: "og:title", content: "Enjaz Racers — Engineered to Outpace Expectations" },
      {
        property: "og:description",
        content: "A STEM Racing team from Dubai. Driven by engineering, united by ambition.",
      },
      { property: "og:type", content: "website" },
    ],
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
      <EngineeringTeaser />
      <PhotoGallery />
      <TeamTeaser />
      <PartnersTeaser />
      <ClosingCta />
    </>
  );
}