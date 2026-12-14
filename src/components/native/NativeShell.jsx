import { useEffect, useRef, useState } from "react";
import { Link, useRouter, useRouterState } from "@tanstack/react-router";
import { ArrowLeft, Cog, Handshake, Home, Info, Mail, UserRound, Users } from "lucide-react";
import { LOGO_WIDE } from "@/lib/brand";
import { isNativeApp } from "@/lib/nativeApp";
import { goBack } from "@/lib/navigation";
import { cn } from "@/lib/utils";

const TABS = [
  { to: "/", label: "Home", icon: Home },
  { to: "/about", label: "About", icon: Info },
  { to: "/engineering", label: "Engineering", icon: Cog },
  { to: "/team", label: "Team", icon: Users },
  { to: "/partners", label: "Partners", icon: Handshake },
  { to: "/contact", label: "Contact", icon: Mail },
];

const ROOTS = TABS.map((tab) => tab.to);

const titleFor = (pathname) => {
  const match = TABS.find((tab) => tab.to === pathname);
  if (match) return match.label;
  if (pathname.startsWith("/admin")) return "Admin";
  if (pathname.startsWith("/account")) return "Account";
  return "";
};

export default function NativeShell() {
  const [active, setActive] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const router = useRouter();
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const touchStart = useRef(null);

  useEffect(() => {
    if (!isNativeApp()) return;
    setActive(true);
    document.documentElement.dataset.native = "true";
    return () => {
      delete document.documentElement.dataset.native;
    };
  }, []);

  useEffect(() => {
    if (!active) return;

    const onTouchStart = (event) => {
      touchStart.current = window.scrollY <= 0 ? event.touches[0].clientY : null;
    };
    const onTouchEnd = (event) => {
      if (touchStart.current === null) return;
      const distance = event.changedTouches[0].clientY - touchStart.current;
      touchStart.current = null;
      if (distance < 80) return;
      setRefreshing(true);
      window.dispatchEvent(new Event("native:refresh"));
      window.setTimeout(() => setRefreshing(false), 900);
    };

    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    return () => {
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchend", onTouchEnd);
    };
  }, [active]);

  if (!active) return null;

  const isRoot = ROOTS.includes(pathname);

  return (
    <>
      <header
        className="fixed inset-x-0 top-0 z-[60] border-b border-white/10 bg-ink/95 backdrop-blur-md"
        style={{ paddingTop: "env(safe-area-inset-top)" }}
      >
        <div className="flex h-14 items-center gap-2 px-2">
          {isRoot ? (
            <Link to="/" className="flex min-w-0 items-center gap-2 px-2" aria-label="Enjaz Racers home">
              <img src={LOGO_WIDE} alt="Enjaz Racers" className="h-7 w-auto" width="160" height="50" />
            </Link>
          ) : (
            <button
              type="button"
              onClick={() => goBack(router)}
              className="flex h-11 items-center gap-1.5 px-2 font-mono text-[11px] uppercase tracking-[0.16em] text-white/85"
              aria-label="Go back"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back
            </button>
          )}

          <span className="min-w-0 flex-1 truncate text-center font-mono text-[11px] uppercase tracking-[0.18em] text-white/60">
            {isRoot ? "" : titleFor(pathname)}
          </span>

          <Link
            to="/account"
            className="flex h-11 w-11 items-center justify-center text-white/75"
            aria-label="Account settings"
          >
            <UserRound className="h-5 w-5" aria-hidden="true" />
          </Link>
        </div>
        {refreshing ? <span className="block h-0.5 w-full animate-pulse bg-brand" aria-hidden="true" /> : null}
        <span role="status" aria-live="polite" className="sr-only">
          {refreshing ? "Refreshing" : ""}
        </span>
      </header>

      <nav
        className="fixed inset-x-0 bottom-0 z-[60] border-t border-white/10 bg-ink/95 backdrop-blur-md"
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
        aria-label="Sections"
      >
        <ul className="grid grid-cols-6">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const current = tab.to === "/" ? pathname === "/" : pathname.startsWith(tab.to);
            return (
              <li key={tab.to}>
                <Link
                  to={tab.to}
                  className={cn(
                    "tab-link flex min-h-[56px] flex-col items-center justify-center gap-1 px-0.5 py-2 font-mono text-[9px] uppercase leading-none tracking-normal transition-colors",
                    current ? "text-brand" : "text-white/60"
                  )}
                  aria-current={current ? "page" : undefined}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                  <span className="truncate">{tab.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}