import { Link, useRouter, useRouterState } from "@tanstack/react-router";
import { ArrowLeft, ExternalLink, LogOut, UserRound } from "lucide-react";
import { useAuth } from "@/lib/AuthContext";
import { cn } from "@/lib/utils";
import { goBack } from "@/lib/navigation";
import { LOGO_ROUND } from "@/lib/brand";

const LINKS = [
  { label: "Enquiries", to: "/admin" },
  { label: "Team", to: "/admin/team" },
  { label: "Engineering", to: "/admin/engineering" },
  { label: "Gallery", to: "/admin/gallery" },
  { label: "Partners", to: "/admin/partners" },
  { label: "Site Content", to: "/admin/content" },
];

export default function AdminShell({ title, description, children, actions }) {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const router = useRouter();
  const { user, logout } = useAuth();

  return (
    <div className="min-h-dvh bg-paper" style={{ paddingBottom: "env(safe-area-inset-bottom)" }}>
      <header
        className="border-b border-ink/10 bg-white"
        style={{ paddingTop: "env(safe-area-inset-top)" }}
      >
        <div className="mx-auto flex h-16 max-w-[1500px] items-center justify-between px-5 md:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => goBack(router, "/admin")}
              className="flex h-11 w-11 items-center justify-center border border-ink/15 text-ink/70 transition-colors hover:border-ink hover:text-ink"
              aria-label="Go back"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <img src={LOGO_ROUND} alt="" aria-hidden="true" className="h-7 w-7" />
            <span className="hidden font-heading text-sm font-semibold uppercase tracking-[0.14em] text-ink sm:inline">
              Enjaz Racers · Admin
            </span>
          </div>
          <div className="flex items-center gap-4">
            <Link
              to="/"
              className="hidden items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-ink/70 transition-colors hover:text-ink sm:flex"
            >
              View site
              <ExternalLink className="h-3 w-3" />
            </Link>
            <span className="hidden font-mono text-[10px] uppercase tracking-[0.18em] text-ink/70 md:block">
              {user?.email}
            </span>
            <Link
              to="/account"
              className="flex items-center gap-1.5 border border-ink/15 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-ink/70 transition-colors hover:border-ink hover:text-ink"
            >
              <UserRound className="h-3 w-3" aria-hidden="true" />
              Account
            </Link>
            <button
              type="button"
              onClick={logout}
              className="flex items-center gap-1.5 border border-ink/15 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-ink/70 transition-colors hover:border-ink hover:text-ink"
            >
              <LogOut className="h-3 w-3" />
              Sign out
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto flex max-w-[1500px] flex-col gap-8 px-5 py-8 md:flex-row md:px-8">
        <nav className="md:w-56 md:shrink-0" aria-label="Admin sections">
          <ul className="flex gap-2 overflow-x-auto md:flex-col md:gap-1 md:overflow-visible">
            {LINKS.map((link) => {
              const active = pathname === link.to;
              return (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className={cn(
                      "block whitespace-nowrap border px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.16em] transition-colors",
                      active
                        ? "border-ink bg-ink text-white"
                        : "border-ink/10 bg-white text-ink/70 hover:border-ink/30 hover:text-ink"
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h1 className="font-heading text-2xl font-semibold uppercase tracking-tight text-ink md:text-3xl">
                {title}
              </h1>
              {description ? (
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink/70">{description}</p>
              ) : null}
            </div>
            {actions}
          </div>

          <div className="mt-8">{children}</div>
        </div>
      </div>
    </div>
  );
}