import { cn } from "@/lib/utils";

export const inputClass =
  "w-full border border-ink/40 bg-white px-4 py-3 text-sm text-ink placeholder:text-ink/60 transition-colors focus:border-signal focus:outline-none";

const TONES = {
  light: { label: "text-ink/75", hint: "text-ink/60", error: "text-destructive" },
  dark: { label: "text-white/85", hint: "text-white/65", error: "text-destructive-soft" },
};

export default function Field({ label, name, error, required, children, hint, tone = "light" }) {
  const colors = TONES[tone] || TONES.light;
  return (
    <div>
      <label
        htmlFor={name}
        className={cn(
          "flex items-baseline justify-between font-mono text-[10px] uppercase tracking-[0.2em]",
          colors.label
        )}
      >
        <span>
          {label}
          {required ? <span className="ml-1 text-brand">*</span> : null}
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