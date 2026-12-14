import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { AlertTriangle, ArrowLeft, Loader2, LogOut, Trash2 } from "lucide-react";
import { useAuth } from "@/lib/AuthContext";
import { deleteMyAccount } from "@/lib/server-fns";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import ThemeToggle from "@/components/site/ThemeToggle";
import { LOGO_WIDE } from "@/lib/brand";

export default function AccountSettings() {
  const { user, logout } = useAuth();
  const removeAccount = useServerFn(deleteMyAccount);
  const [confirming, setConfirming] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState("");

  const isAdmin = user?.role === "admin";

  const handleDelete = async () => {
    setDeleting(true);
    setError("");
    try {
      await removeAccount();
      setConfirming(false);
      await logout("/");
    } catch (deleteError) {
      setDeleting(false);
      setConfirming(false);
      setError(
        isAdmin
          ? "Admin accounts are removed by another administrator."
          : "We could not delete your account just now. Please try again."
      );
    }
  };

  return (
    <div className="min-h-dvh bg-paper" style={{ paddingBottom: "env(safe-area-inset-bottom)" }}>
      <header
        className="border-b border-ink/10 bg-white"
        style={{ paddingTop: "env(safe-area-inset-top)" }}
      >
        <div className="mx-auto flex h-16 max-w-3xl items-center gap-3 px-5">
          <Link
            to="/"
            className="flex h-11 w-11 items-center justify-center border border-ink/15 text-ink/70 transition-colors hover:border-ink hover:text-ink"
            aria-label="Back to the site"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </Link>
          <img src={LOGO_WIDE} alt="Enjaz Racers" className="h-7 w-auto" width="160" height="50" />
        </div>
      </header>

      <div className="mx-auto max-w-3xl px-5 py-10">
        <h1 className="font-heading text-2xl font-semibold uppercase tracking-tight text-ink md:text-3xl">
          Account settings
        </h1>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink/70">
          Manage the account you use to sign in to Enjaz Racers.
        </p>

        <section className="mt-8 border border-ink/10 bg-white p-6">
          <h2 className="font-heading text-base font-semibold uppercase tracking-tight text-ink">
            Your details
          </h2>
          <dl className="mt-4 space-y-3 text-sm">
            <div className="flex flex-wrap gap-x-3">
              <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink/70">Name</dt>
              <dd className="text-ink">{user?.full_name || "Not set"}</dd>
            </div>
            <div className="flex flex-wrap gap-x-3">
              <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink/70">Email</dt>
              <dd className="text-ink">{user?.email || "Not set"}</dd>
            </div>
            <div className="flex flex-wrap gap-x-3">
              <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink/70">Role</dt>
              <dd className="text-ink">{isAdmin ? "Administrator" : "Member"}</dd>
            </div>
          </dl>

          <button
            type="button"
            onClick={() => logout("/")}
            className="mt-6 inline-flex items-center gap-2 border border-ink/20 px-4 py-3 font-mono text-[10px] uppercase tracking-[0.18em] text-ink transition-colors hover:border-ink hover:bg-ink hover:text-paper"
          >
            <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
            Sign out
          </button>
        </section>

        <section className="mt-6 border border-ink/10 bg-white p-6">
          <h2 className="font-heading text-base font-semibold uppercase tracking-tight text-ink">
            Appearance
          </h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink/70">
            Choose how the app looks. System follows the dark mode setting on your device.
          </p>
          <div className="mt-4">
            <ThemeToggle />
          </div>
        </section>

        <section className="mt-6 border border-destructive/30 bg-white p-6">
          <h2 className="font-heading text-base font-semibold uppercase tracking-tight text-ink">
            Delete account
          </h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink/70">
            Deleting your account permanently removes your profile and your sign-in from Enjaz Racers.
            This cannot be undone, and you will need to register again to use the app.
          </p>
          {isAdmin ? (
            <p className="mt-3 text-sm leading-relaxed text-ink/70">
              Administrator accounts cannot be deleted from the app. Ask another administrator to remove
              this account.
            </p>
          ) : null}
          {error ? <p className="mt-3 text-sm text-destructive">{error}</p> : null}

          <button
            type="button"
            onClick={() => setConfirming(true)}
            disabled={isAdmin}
            className="mt-5 inline-flex items-center gap-2 bg-destructive px-4 py-3 font-mono text-[10px] uppercase tracking-[0.18em] text-white transition-colors hover:bg-destructive/90 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            Delete my account
          </button>
        </section>
      </div>

      <Dialog open={confirming} onOpenChange={(value) => (deleting ? null : setConfirming(value))}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="font-heading text-lg uppercase tracking-tight">
              Delete your account?
            </DialogTitle>
          </DialogHeader>
          <div className="flex gap-3">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-destructive" aria-hidden="true" />
            <p className="text-sm leading-relaxed text-ink/70">
              This permanently deletes your profile and sign-in for {user?.email}. It cannot be undone.
            </p>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setConfirming(false)}
              disabled={deleting}
              className="px-4 py-3 font-mono text-[10px] uppercase tracking-[0.18em] text-ink/70 hover:text-ink"
            >
              Keep my account
            </button>
            <button
              type="button"
              onClick={handleDelete}
              disabled={deleting}
              className="inline-flex items-center gap-2 bg-destructive px-5 py-3 font-mono text-[10px] uppercase tracking-[0.18em] text-white hover:bg-destructive/90 disabled:opacity-60"
            >
              {deleting ? <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" /> : null}
              Delete account
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}