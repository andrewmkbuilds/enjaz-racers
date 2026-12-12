import { cn } from "@/lib/utils";

export const inputClass =
  "w-full border border-ink/15 bg-white px-4 py-3 text-sm text-ink placeholder:text-ink/35 transition-colors focus:border-signal focus:outline-none";

export default function Field({ label, name, error, required, children, hint }) {
  return (
    <div>
      <label htmlFor={name} className="flex items-baseline justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-ink/55">
        <span>
          {label}
          {required ? <span className="ml-1 text-brand">*</span> : null}
        </span>
        {hint ? <span className="normal-case tracking-normal text-ink/35">{hint}</span> : null}
      </label>
      <div className="mt-2">{children}</div>
      {error ? <p className="mt-1.5 text-xs text-destructive">{error}</p> : null}
    </div>
  );
}

export function FieldError({ children }) {
  return <p className="mt-1.5 text-xs text-destructive">{children}</p>;
}

export function fieldBorder(error) {
  return cn(error && "border-destructive");
}