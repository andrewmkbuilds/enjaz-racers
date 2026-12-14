import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { ArrowRight, Check, Loader2 } from "lucide-react";
import { subscribeToNewsletter } from "@/lib/server-fns";

export default function NewsletterForm() {
  const subscribe = useServerFn(subscribeToNewsletter);
  const [email, setEmail] = useState("");
  const [trap, setTrap] = useState("");
  const [startedAt] = useState(() => Date.now());
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    const value = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      setError("Enter a valid email address.");
      return;
    }
    setError("");
    setStatus("loading");
    try {
      await subscribe({
        data: { email: value, company_fax: trap, elapsed_ms: Date.now() - startedAt },
      });
      setStatus("done");
      setEmail("");
    } catch (submitError) {
      setStatus("idle");
      setError("We could not sign you up just now. Please try again.");
    }
  };

  if (status === "done") {
    return (
      <p className="mt-4 flex items-start gap-2 text-sm leading-relaxed text-white/70">
        <Check className="mt-0.5 h-4 w-4 shrink-0 text-signal" aria-hidden="true" />
        You are on the list. Team news and engineering updates will land in your inbox.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="relative mt-4">
      <input
        type="text"
        name="company_fax"
        value={trap}
        onChange={(event) => setTrap(event.target.value)}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="pointer-events-none absolute left-[-9999px] h-0 w-0 opacity-0"
      />
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <div className="flex items-stretch border border-white/25 transition-colors focus-within:border-signal">
        <input
          id="newsletter-email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="you@email.com"
          autoComplete="email"
          className="min-w-0 flex-1 bg-transparent px-4 py-3 text-sm text-white placeholder:text-white/40 focus:outline-none"
        />
        <button
          type="submit"
          disabled={status === "loading"}
          className="group inline-flex items-center gap-2 bg-brand px-4 py-3 font-mono text-[10px] uppercase tracking-[0.18em] text-white transition-colors hover:bg-brand/90 disabled:opacity-60"
        >
          {status === "loading" ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
          ) : (
            <>
              Join
              <ArrowRight className="icon-nudge h-3.5 w-3.5" aria-hidden="true" />
            </>
          )}
        </button>
      </div>
      {error ? (
        <p className="mt-2 text-xs text-destructive-soft">{error}</p>
      ) : (
        <p className="mt-2 text-xs text-white/55">Team news and engineering updates. Unsubscribe any time.</p>
      )}
    </form>
  );
}