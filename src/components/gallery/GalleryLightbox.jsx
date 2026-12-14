import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Image } from "@/components/ui/image";

export default function GalleryLightbox({ item, onClose }) {
  return (
    <Dialog open={Boolean(item)} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-5xl border-0 bg-ink p-0 text-white">
        {item ? (
          <div>
            <div className="relative h-[60vh] w-full bg-black">
              <Image
                src={item.image_url}
                alt={item.title || "Enjaz Racers"}
                className="h-full w-full"
                fittingType="fit"
              />
            </div>
            <div className="p-5 md:p-6">
              {item.category ? (
                <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-brand">
                  {item.category}
                </span>
              ) : null}
              <DialogTitle className="mt-2 font-heading text-lg font-semibold uppercase tracking-tight">
                {item.title || "Gallery"}
              </DialogTitle>
              {item.caption ? (
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/60">{item.caption}</p>
              ) : null}
            </div>
          </div>
        ) : null}
      </DialogContent>
    </Dialog>
  );
}