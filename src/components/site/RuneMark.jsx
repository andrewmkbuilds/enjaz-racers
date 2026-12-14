import { cn } from "@/lib/utils";

export function RuneTyr({ className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
      className={cn("h-4 w-4", className)}
    >
      <path d="M12 22V2M12 2 4 10M12 2l8 8" />
    </svg>
  );
}

export function RuneFrey({ className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
      className={cn("h-4 w-4", className)}
    >
      <path d="M12 2 22 12 12 22 2 12Z" />
    </svg>
  );
}

export default function RuneMark({ className, runeClassName }) {
  return (
    <span className={cn("rune-hover inline-flex items-center gap-1.5 text-signal", className)} aria-hidden="true">
      <RuneTyr className={runeClassName} />
      <RuneFrey className={runeClassName} />
    </span>
  );
}