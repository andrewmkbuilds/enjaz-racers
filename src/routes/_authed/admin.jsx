import { createFileRoute, Outlet, Link } from "@tanstack/react-router";
import { ShieldAlert } from "lucide-react";
import { useAuth } from "@/lib/AuthContext";

export const Route = createFileRoute("/_authed/admin")({
  component: AdminLayout,
});

function AdminLayout() {
  const { user, isLoadingAuth } = useAuth();

  if (isLoadingAuth) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-paper">
        <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-ink/65">Checking access</span>
      </div>
    );
  }

  if (user?.role !== "admin") {
    return (
      <div className="flex min-h-screen items-center justify-center bg-paper px-6">
        <div className="max-w-md border border-ink/15 bg-white p-8 text-center">
          <ShieldAlert className="mx-auto h-6 w-6 text-brand" />
          <h1 className="mt-4 font-heading text-xl font-semibold uppercase tracking-tight text-ink">
            Admin access only
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-ink/60">
            This area is restricted to team administrators. If you believe you should have access,
            ask a team admin to update your role.
          </p>
          <Link
            to="/"
            className="mt-6 inline-block bg-ink px-5 py-3 font-mono text-[10px] uppercase tracking-[0.18em] text-white"
          >
            Back to site
          </Link>
        </div>
      </div>
    );
  }

  return <Outlet />;
}