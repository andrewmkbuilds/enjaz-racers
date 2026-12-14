import { useCallback, useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Image } from "@/components/ui/image";
import { LOGO_WIDE } from "@/lib/brand";

export const Route = createFileRoute("/unsubscribe")({
  head: () => ({
    meta: [
      { title: "Unsubscribe — Enjaz Racers" },
      { name: "description", content: "Update your Enjaz Racers newsletter preferences." },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: UnsubscribePage,
});

const COPY = {
  checking: {
    eyebrow: "Email preferences",
    title: "Updating your preferences",
    body: "One moment while we remove your address from the newsletter list.",
  },
  done: {
    eyebrow: "Email preferences",
    title: "You're unsubscribed",
    body: "You will no longer receive newsletter emails from Enjaz Racers. Transactional emails, such as receipts, password resets and account notices, still arrive.",
  },
  preview: {
    eyebrow: "Email preferences",
    title: "You're unsubscribed",
    body: "You will no longer receive newsletter emails from Enjaz Racers. Transactional emails, such as receipts, password resets and account notices, still arrive.",
  },
  invalid: {
    eyebrow: "Email preferences",
    title: "This link isn't valid",
    body: "The unsubscribe link may be incomplete or already used. If you still receive newsletter emails, contact the team and we will remove you from the list.",
  },
  error: {
    eyebrow: "Email preferences",
    title: "We couldn't update your preferences",
    body: "Something went wrong at our end. Try again in a moment.",
  },
};

const isEditorPreview = () =>
  window.self !== window.top || /^preview(-sandbox)?--/.test(window.location.hostname);

function UnsubscribePage() {
  const [state, setState] = useState("checking");
  const [token, setToken] = useState("");

  const submit = useCallback(async (value) => {
    setState("checking");
    try {
      const response = await fetch("/api/app-emails/unsubscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token: value }),
      });
      if (response.ok) setState("done");
      else if (response.status === 400) setState("invalid");
      else setState("error");
    } catch {
      setState("error");
    }
  }, []);

  useEffect(() => {
    const value = new URLSearchParams(window.location.hash.slice(1)).get("token") || "";
    if (!value) {
      setState(isEditorPreview() ? "preview" : "invalid");
      return;
    }
    setToken(value);
    submit(value);
  }, [submit]);

  const copy = COPY[state] || COPY.checking;

  return (
    <main
      className="relative flex min-h-screen flex-col overflow-hidden bg-ink text-white"
      style={{
        paddingTop: "env(safe-area-inset-top)",
        paddingBottom: "env(safe-area-inset-bottom)",
      }}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-1/4 h-80 w-80 rounded-full bg-brand/20 blur-[130px]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-signal/60 to-transparent"
      />

      <header className="relative px-6 pt-8 md:px-10">
        <Link to="/" aria-label="Enjaz Racers home" className="inline-block">
          <Image src={LOGO_WIDE} alt="Enjaz Racers" className="h-9 w-auto md:h-10" fittingType="fit" />
        </Link>
      </header>

      <div className="relative flex flex-1 items-center justify-center px-6 py-16">
        <div className="w-full max-w-xl border border-white/12 bg-white/[0.03] p-8 md:p-12">
          <div className="flex items-center gap-2.5">
            <span className="h-px w-4 bg-signal" aria-hidden="true" />
            <span className="h-px w-6 bg-white/25" aria-hidden="true" />
            <span className="ml-1.5 font-mono text-[10px] uppercase tracking-[0.24em] text-white/65">
              {copy.eyebrow}
            </span>
          </div>

          <h1 className="mt-6 font-heading text-[clamp(1.8rem,4vw,2.6rem)] font-semibold uppercase leading-[0.95] tracking-[-0.03em]">
            {copy.title}
          </h1>

          <p className="mt-5 max-w-md text-sm leading-relaxed text-white/70">{copy.body}</p>

          {state === "preview" ? (
            <p className="mt-6 inline-block border border-white/15 px-2 py-1 font-mono text-[9px] uppercase tracking-[0.2em] text-white/55">
              Preview
            </p>
          ) : null}

          {state === "error" ? (
            <button
              type="button"
              onClick={() => submit(token)}
              className="mt-8 inline-flex items-center gap-2 bg-brand px-6 py-3 font-mono text-[10px] uppercase tracking-[0.2em] text-white transition-colors duration-200 hover:bg-brand/90"
            >
              Try again
              <span aria-hidden="true">→</span>
            </button>
          ) : null}

          {state === "invalid" ? (
            <Link
              to="/contact"
              className="mt-8 inline-flex items-center gap-2 border border-white/20 px-6 py-3 font-mono text-[10px] uppercase tracking-[0.2em] text-white transition-colors duration-200 hover:border-signal hover:text-signal"
            >
              Contact the team
              <span aria-hidden="true">→</span>
            </Link>
          ) : null}

          {state === "checking" ? (
            <span className="mt-8 block h-px w-24 animate-pulse bg-brand/70" aria-hidden="true" />
          ) : null}
        </div>
      </div>

      <footer className="relative px-6 pb-8 md:px-10">
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">
          Enjaz Racers · Dubai, UAE
        </p>
      </footer>
    </main>
  );
}