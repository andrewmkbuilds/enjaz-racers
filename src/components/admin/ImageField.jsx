import { useState } from "react";
import { base44 } from "@/api/base44Client";
import { toast } from "sonner";
import { Loader2, Upload } from "lucide-react";
import { inputClass } from "@/components/forms/Field";
import { cn } from "@/lib/utils";

export default function ImageField({ value, onChange, placeholder = "https://" }) {
  const [uploading, setUploading] = useState(false);

  const handleFile = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const result = await base44.integrations.Core.UploadPublicFile({ file });
      onChange(result.file_url);
      toast.success("Image uploaded");
    } catch (error) {
      toast.error("That upload did not work. Try a smaller image.");
    } finally {
      setUploading(false);
      event.target.value = "";
    }
  };

  return (
    <div className="space-y-2">
      <input
        value={value || ""}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className={inputClass}
      />
      <div className="flex items-center gap-3">
        <label
          className={cn(
            "inline-flex cursor-pointer items-center gap-2 border border-ink/15 bg-white px-3 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-ink/70 transition-colors hover:border-ink",
            uploading && "cursor-wait opacity-60"
          )}
        >
          {uploading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Upload className="h-3.5 w-3.5" />}
          {uploading ? "Uploading" : "Upload image"}
          <input type="file" accept="image/*" className="hidden" onChange={handleFile} disabled={uploading} />
        </label>
        {value ? (
          <img src={value} alt="" className="h-10 w-16 border border-ink/10 object-cover" />
        ) : null}
      </div>
    </div>
  );
}