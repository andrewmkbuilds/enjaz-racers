import { useRef, useState } from "react";
import { base44 } from "@/api/base44Client";
import { toast } from "sonner";
import { ImagePlus, Loader2, RefreshCw, X } from "lucide-react";
import { Image } from "@/components/ui/image";
import { inputClass } from "@/components/forms/Field";
import { cn } from "@/lib/utils";

export default function PortraitUploader({ value, name, onChange }) {
  const [uploading, setUploading] = useState(false);
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef(null);

  const handleFile = async (file) => {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      toast.error("Choose a JPG, PNG or WebP image.");
      return;
    }
    setUploading(true);
    try {
      const result = await base44.integrations.Core.UploadPublicFile({ file });
      onChange(result.file_url);
      toast.success("Portrait uploaded");
    } catch (error) {
      toast.error("That upload did not work. Try a smaller image.");
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  return (
    <div>
      <div
        onDragOver={(event) => {
          event.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(event) => {
          event.preventDefault();
          setDragging(false);
          handleFile(event.dataTransfer.files?.[0]);
        }}
        className={cn(
          "relative flex aspect-[4/5] w-full items-center justify-center overflow-hidden border border-dashed transition-colors",
          dragging ? "border-brand bg-brand/5" : "border-ink/30 bg-paper"
        )}
      >
        {value ? (
          <>
            <Image
              src={value}
              alt={name ? `${name} portrait` : "Team portrait"}
              className="h-full w-full"
              fittingType="fill"
            />
            <button
              type="button"
              onClick={() => onChange("")}
              aria-label="Remove portrait"
              className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center bg-ink/85 text-white transition-colors hover:bg-destructive"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </>
        ) : (
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            disabled={uploading}
            className="flex h-full w-full flex-col items-center justify-center gap-2 px-4 text-center"
          >
            {uploading ? (
              <Loader2 className="h-6 w-6 animate-spin text-ink/70" />
            ) : (
              <ImagePlus className="h-6 w-6 text-ink/70" />
            )}
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink/70">
              {uploading ? "Uploading" : "Upload portrait"}
            </span>
            <span className="text-xs leading-snug text-ink/70">Drag a file here or click to browse</span>
          </button>
        )}
      </div>

      <div className="mt-3 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={uploading}
          className="inline-flex items-center gap-1.5 border border-ink/20 bg-white px-3 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-ink transition-colors hover:border-ink disabled:opacity-60"
        >
          {uploading ? <Loader2 className="h-3 w-3 animate-spin" /> : <RefreshCw className="h-3 w-3" />}
          {value ? "Replace" : "Choose file"}
        </button>
        <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-ink/70">JPG or PNG</span>
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(event) => handleFile(event.target.files?.[0])}
        disabled={uploading}
      />

      <input
        value={value || ""}
        onChange={(event) => onChange(event.target.value)}
        placeholder="or paste an image URL"
        aria-label="Portrait image URL"
        className={cn(inputClass, "mt-2 text-xs")}
      />
      <p className="mt-1.5 text-xs leading-relaxed text-ink/70">
        Portrait crop, at least 800px wide. Uploads are stored publicly so the team page can show them.
      </p>
    </div>
  );
}