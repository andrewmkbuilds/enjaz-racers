import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { LOGO_WIDE, NAV_LINKS } from "@/lib/brand";
import { cn } from "@/lib/utils";

export default function SiteNav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (state) => state.location.pathname });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const overHero = pathname === "/" && !scrolled;
  const solid = !overHero;

  return (
    <header
      style={{ paddingTop: "env(safe-area-inset-top)" }}
      className={cn(
        "site-topnav fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        solid ? "border-b border-white/10 bg-ink/95 backdrop-blur-md" : "bg-transparent"
      )}
    >
      <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between px-5 md:h-20 md:px-8">
        <Link to="/" aria-label="Enjaz Racers home" className="shrink-0">
          <img
            src={LOGO_WIDE}
            alt="Enjaz Racers"
            className="h-8 w-auto md:h-10"
            width="180"
            height="56"
          />
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.to;
            return (
              <Link
                key={link.to}
                to={link.to}
                className={cn(
                  "group relative font-mono text-[11px] uppercase tracking-[0.18em] transition-colors",
                  active ? "text-white" : "text-white/65 hover:text-signal"
                )}
              >
                {link.label}
                <span
                  className={cn(
                    "absolute -bottom-1.5 left-0 h-px transition-all duration-300",
                    active ? "w-full bg-brand" : "w-0 bg-signal group-hover:w-full"
                  )}
                />
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            to="/partners"
            hash="enquire"
            className="hidden items-center gap-2 bg-brand px-5 py-3 font-mono text-[10px] uppercase tracking-[0.18em] text-white transition-colors hover:bg-brand/90 md:inline-flex"
          >
            Become a Partner
            <span aria-hidden="true" className="text-white/80">
              →
            </span>
          </Link>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            className="flex h-11 w-11 items-center justify-center border border-white/20 text-white lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="site-mobile-menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div id="site-mobile-menu" className="border-t border-white/10 bg-ink lg:hidden">
          <nav className="mx-auto flex max-w-[1400px] flex-col px-5 py-4" aria-label="Mobile">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="flex items-center justify-between border-b border-white/10 py-4 font-heading text-xl font-semibold uppercase tracking-tight text-white"
              >
                {link.label}
                <span aria-hidden="true" className="font-mono text-xs text-signal/90">
                  ↗
                </span>
              </Link>
            ))}
            <Link
              to="/partners"
              hash="enquire"
              className="mt-5 flex items-center justify-center bg-brand px-5 py-4 font-mono text-[11px] uppercase tracking-[0.2em] text-white"
            >
              Become a Partner
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}