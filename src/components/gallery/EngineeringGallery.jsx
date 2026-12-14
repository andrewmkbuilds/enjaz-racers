import { useState } from "react";
import Reveal from "@/components/site/Reveal";
import SectionLabel from "@/components/site/SectionLabel";
import GalleryTile from "@/components/gallery/GalleryTile";
import GalleryLightbox from "@/components/gallery/GalleryLightbox";
import { useCollection } from "@/hooks/useCollection";
import { useAuth } from "@/lib/AuthContext";

const RATIOS = [
  "aspect-[4/5]",
  "aspect-[4/3]",
  "aspect-square",
  "aspect-[3/4]",
  "aspect-[3/2]",
  "aspect-[5/4]",
];

export default function EngineeringGallery() {
  const { items, loading } = useCollection("GalleryItem", {
    sort: "order",
    filter: { published: true },
  });
  const { user } = useAuth();
  const [active, setActive] = useState(null);

  if (loading) return null;

  if (items.length === 0) {
    if (user?.role !== "admin") return null;
    return (
      <section className="bg-ink py-16 text-white md:py-20">
        <div className="mx-auto max-w-[1400px] px-5 md:px-8">
          <SectionLabel tone="dark">Gallery / On track</SectionLabel>
          <h2 className="mt-5 font-heading text-[clamp(1.8rem,4vw,3rem)] font-semibold uppercase leading-[0.94] tracking-[-0.03em]">
            The car, in motion
          </h2>
          <div className="mt-8 border border-dashed border-white/20 p-10 text-center">
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-brand">Gallery empty</p>
            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-white/70">
              Add photos from Dashboard → Gallery. Published photos appear here in a full-width grid.
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-ink py-16 text-white md:py-24">
      <div className="mx-auto max-w-[1400px] px-5 md:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Reveal>
            <SectionLabel tone="dark">Gallery / On track</SectionLabel>
            <h2 className="mt-5 font-heading text-[clamp(1.8rem,4vw,3rem)] font-semibold uppercase leading-[0.94] tracking-[-0.03em]">
              The car, <span className="text-brand">in motion</span>
            </h2>
          </Reveal>
          <Reveal delay={60}>
            <p className="max-w-sm text-sm leading-relaxed text-white/70">
              Build photographs, track runs and race weekends. Every frame is our own car, our own
              work.
            </p>
          </Reveal>
        </div>
      </div>

      <div className="mt-10 w-full px-2 md:px-3">
        <div className="columns-1 gap-2 sm:columns-2 lg:columns-3 xl:columns-4">
          {items.map((item, index) => (
            <GalleryTile
              key={item.id}
              item={item}
              ratio={RATIOS[index % RATIOS.length]}
              onOpen={setActive}
            />
          ))}
        </div>
      </div>

      <GalleryLightbox item={active} onClose={() => setActive(null)} />
    </section>
  );
}