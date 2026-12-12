import { Image } from "@/components/ui/image";
import { cn } from "@/lib/utils";

export default function GalleryTile({ item, ratio = "aspect-[4/3]", onOpen }) {
  const label = item.title || "Enjaz Racers";

  return (
    <button
      type="button"
      onClick={() => onOpen(item)}
      className="group relative mb-3 block w-full break-inside-avoid overflow-hidden bg-ink text-left"
    >
      <div className={cn("relative w-full", ratio)}>
        <Image
          src={item.image_url}
          alt={label}
          className="h-full w-full transition-transform duration-700 group-hover:scale-[1.05]"
          fittingType="fill"
        />
        <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/95 via-ink/20 to-transparent" />
        <span className="pointer-events-none absolute inset-x-0 bottom-0 p-4">
          {item.category ? (
            <span className="font-mono text-[9px] uppercase tracking-[0.24em] text-brand">
              {item.category}
            </span>
          ) : null}
          <span className="mt-1 block font-heading text-sm font-semibold uppercase tracking-tight text-white">
            {label}
          </span>
        </span>
        <span className="pointer-events-none absolute inset-0 border border-white/0 transition-colors duration-300 group-hover:border-signal/70" />
      </div>
    </button>
  );
}