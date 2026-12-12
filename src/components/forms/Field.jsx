import { cn } from "@/lib/utils";

export const inputClass =
  "w-full border border-ink/50 bg-white px-4 py-3 text-sm text-ink placeholder:text-ink/70 transition-colors focus:border-ink focus:outline-none";

const TONES = {
  light: { label: "text-ink/80", hint: "text-ink/70", error: "text-destructive", mark: "text-brand-ink" },
  dark: { label: "text-white", hint: "text-white/75", error: "text-destructive-soft", mark: "text-brand" },
};

export default function Field({ label, name, error, required, children, hint, tone = "light" }) {
  const colors = TONES[tone] || TONES.light;
  return (
    <div>
      <label
        htmlFor={name}
        className={cn(
          "flex items-baseline justify-between font-mono text-[11px] uppercase tracking-[0.18em]",
          colors.label
        )}
      >
        <span>
          {label}
          {required ? <span className={cn("ml-1", colors.mark)}>*</span> : null}
        </span>
        {hint ? <span className={cn("normal-case tracking-normal", colors.hint)}>{hint}</span> : null}
      </label>
      <div className="mt-2">{children}</div>
      {error ? <p className={cn("mt-1.5 text-xs", colors.error)}>{error}</p> : null}
    </div>
  );
}

export function FieldError({ children, tone = "light" }) {
  return <p className={cn("mt-1.5 text-xs", (TONES[tone] || TONES.light).error)}>{children}</p>;
}

export function fieldBorder(error) {
  return cn(error && "border-destructive");
}