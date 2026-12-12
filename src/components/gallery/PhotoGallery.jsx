import { useState } from "react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Image } from "@/components/ui/image";
import Reveal from "@/components/site/Reveal";
import SectionLabel from "@/components/site/SectionLabel";
import GalleryTile from "@/components/gallery/GalleryTile";
import { useCollection } from "@/hooks/useCollection";
import { useAuth } from "@/lib/AuthContext";

const RATIOS = [
  "aspect-[4/3]",
  "aspect-[3/4]",
  "aspect-square",
  "aspect-[4/5]",
  "aspect-[3/2]",
  "aspect-[5/4]",
];

export default function PhotoGallery() {
  const { items, loading } = useCollection("GalleryItem", { sort: "order", filter: { published: true } });
  const { user } = useAuth();
  const [active, setActive] = useState(null);

  if (loading) return null;

  if (items.length === 0) {
    if (user?.role !== "admin") return null;
    return (
      <section className="bg-ink py-16 text-white md:py-20">
        <div className="mx-auto max-w-[1600px] px-4 md:px-6">
          <SectionLabel tone="dark">Gallery</SectionLabel>
          <h2 className="mt-5 font-heading text-[clamp(1.9rem,4.4vw,3.4rem)] font-semibold uppercase leading-[0.92] tracking-[-0.03em]">
            Prototypes and race days
          </h2>
          <div className="mt-8 border border-dashed border-white/20 p-10 text-center">
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-brand">Gallery empty</p>
            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-white/50">
              Add photos from Dashboard → Gallery. Published photos appear here in a full-width layout.
            </p>
          </div>
        </div>
      </section>
    );
  }

  const [featured, ...rest] = items;

  return (
    <section className="relative overflow-hidden bg-ink py-16 text-white md:py-20">
      <div className="mx-auto max-w-[1600px] px-3 md:px-5">
        <div className="flex flex-wrap items-end justify-between gap-6 px-2">
          <Reveal>
            <SectionLabel tone="dark">Gallery / In the field</SectionLabel>
            <h2 className="mt-5 font-heading text-[clamp(1.9rem,4.4vw,3.4rem)] font-semibold uppercase leading-[0.92] tracking-[-0.03em]">
              Prototypes <span className="text-brand">and race days</span>
            </h2>
          </Reveal>
          <Reveal delay={60}>
            <p className="max-w-sm text-sm leading-relaxed text-white/50">
              From the workshop bench to the start line. Every frame comes from our own build and our
              race weekends.
            </p>
          </Reveal>
        </div>

        <Reveal delay={80} className="mt-9">
          <button
            type="button"
            onClick={() => setActive(featured)}
            className="group relative block w-full overflow-hidden bg-ink"
          >
            <div className="relative aspect-[16/11] w-full md:aspect-[21/9]">
              <Image
                src={featured.image_url}
                alt={featured.title || "Enjaz Racers"}
                className="h-full w-full transition-transform duration-700 group-hover:scale-[1.03]"
                fittingType="fill"
              />
              <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
              <span className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-3 p-5 md:p-8">
                <span>
                  {featured.category ? (
                    <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-brand">
                      {featured.category}
                    </span>
                  ) : null}
                  <span className="mt-2 block font-heading text-xl font-semibold uppercase tracking-tight md:text-3xl">
                    {featured.title}
                  </span>
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/60">
                  View frame →
                </span>
              </span>
            </div>
          </button>
        </Reveal>

        {rest.length > 0 && (
          <div className="mt-3 columns-1 gap-3 sm:columns-2 lg:columns-3">
            {rest.map((item, index) => (
              <GalleryTile
                key={item.id}
                item={item}
                ratio={RATIOS[index % RATIOS.length]}
                onOpen={setActive}
              />
            ))}
          </div>
        )}
      </div>

      <Dialog open={Boolean(active)} onOpenChange={(open) => !open && setActive(null)}>
        <DialogContent className="max-w-5xl border-0 bg-ink p-0 text-white">
          {active ? (
            <div>
              <div className="relative h-[60vh] w-full bg-black">
                <Image
                  src={active.image_url}
                  alt={active.title || "Enjaz Racers"}
                  className="h-full w-full"
                  fittingType="fit"
                />
              </div>
              <div className="p-5 md:p-6">
                {active.category ? (
                  <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-brand">
                    {active.category}
                  </span>
                ) : null}
                <DialogTitle className="mt-2 font-heading text-lg font-semibold uppercase tracking-tight">
                  {active.title || "Gallery"}
                </DialogTitle>
                {active.caption ? (
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/60">{active.caption}</p>
                ) : null}
              </div>
            </div>
          ) : null}
        </DialogContent>
      </Dialog>
    </section>
  );
}