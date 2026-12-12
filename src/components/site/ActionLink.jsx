import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";

const VARIANTS = {
  primary: "bg-brand text-white shadow-[inset_0_-2px_0_0_hsl(var(--signal))] hover:bg-brand/90",
  outline: "border border-ink/25 text-ink hover:border-signal hover:bg-ink hover:text-paper",
  ghost: "border border-white/30 text-white hover:border-signal hover:text-signal",
  signal: "bg-signal text-ink hover:bg-signal/90",
};

export default function ActionLink({ to, href, variant = "primary", className, children, ...rest }) {
  const classes = cn(
    "group inline-flex items-center justify-center gap-3 px-7 py-4 font-mono text-[11px] uppercase tracking-[0.2em] transition-colors duration-200",
    VARIANTS[variant] || VARIANTS.primary,
    className
  );

  if (href) {
    return (
      <a href={href} className={classes} {...rest}>
        {children}
      </a>
    );
  }

  return (
    <Link to={to} className={classes} {...rest}>
      {children}
    </Link>
  );
}