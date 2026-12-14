import { useState } from "react";
import { base44 } from "@/api/base44Client";
import { Check, Loader2 } from "lucide-react";
import Field, { inputClass, fieldBorder } from "@/components/forms/Field";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { cn } from "@/lib/utils";

const CATEGORIES = [
  { value: "general", label: "General enquiry" },
  { value: "sponsorship", label: "Sponsorship" },
  { value: "collaboration", label: "Collaboration" },
];

const EMPTY = { name: "", email: "", category: "general", message: "" };

export default function ContactForm() {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [submitError, setSubmitError] = useState("");

  const update = (key) => (event) => {
    setForm((previous) => ({ ...previous, [key]: event.target.value }));
    setErrors((previous) => ({ ...previous, [key]: undefined }));
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = "Your name is required.";
    if (!form.email.trim()) next.email = "Email is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = "Enter a valid email address.";
    if (!form.message.trim()) next.message = "Please add a message.";
    return next;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setStatus("loading");
    setSubmitError("");
    try {
      await base44.entities.ContactMessage.create({
        name: form.name.trim(),
        email: form.email.trim(),
        category: form.category,
        message: form.message.trim(),
        status: "new",
      });
      setStatus("success");
      setForm(EMPTY);
    } catch (error) {
      setStatus("idle");
      setSubmitError("We could not send that just now. Please try again in a moment.");
    }
  };

  if (status === "success") {
    return (
      <div className="border border-signal/40 bg-white p-8 md:p-10">
        <span className="flex h-10 w-10 items-center justify-center bg-signal text-ink">
          <Check className="h-5 w-5" />
        </span>
        <h3 className="mt-5 font-heading text-2xl font-semibold uppercase tracking-tight text-ink">
          Message sent
        </h3>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-ink/70">
          Thank you for getting in touch. Your message is with the team and we will reply as soon as
          we can.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 font-mono text-[10px] uppercase tracking-[0.2em] text-brand-ink underline underline-offset-4"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Your name" name="contact-name" required error={errors.name}>
          <input
            id="contact-name"
            value={form.name}
            onChange={update("name")}
            className={cn(inputClass, fieldBorder(errors.name))}
            placeholder="Full name"
            autoComplete="name"
          />
        </Field>

        <Field label="Email" name="contact-email" required error={errors.email}>
          <input
            id="contact-email"
            type="email"
            value={form.email}
            onChange={update("email")}
            className={cn(inputClass, fieldBorder(errors.email))}
            placeholder="you@example.com"
            autoComplete="email"
          />
        </Field>
      </div>

      <Field label="Enquiry category" name="contact-category">
        <Select
          value={form.category}
          onValueChange={(value) => {
            setForm((previous) => ({ ...previous, category: value }));
            setErrors((previous) => ({ ...previous, category: undefined }));
          }}
        >
          <SelectTrigger
            id="contact-category"
            className="h-[46px] w-full rounded-none border-ink/20 bg-white text-left text-sm text-ink"
          >
            <SelectValue placeholder="Select a category" />
          </SelectTrigger>
          <SelectContent>
            {CATEGORIES.map((category) => (
              <SelectItem key={category.value} value={category.value}>
                {category.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </Field>

      <Field label="Message" name="contact-message" required error={errors.message}>
        <textarea
          id="contact-message"
          rows={6}
          value={form.message}
          onChange={update("message")}
          className={cn(inputClass, "resize-y", fieldBorder(errors.message))}
          placeholder="How can we help?"
        />
      </Field>

      {submitError ? <p className="text-sm text-destructive">{submitError}</p> : null}

      <button
        type="submit"
        disabled={status === "loading"}
        className="inline-flex items-center justify-center gap-3 bg-brand px-8 py-4 font-mono text-[11px] uppercase tracking-[0.2em] text-white shadow-[inset_0_-2px_0_0_hsl(var(--signal))] transition-colors hover:bg-brand/90 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === "loading" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Sending
          </>
        ) : (
          <>
            Send message
            <span aria-hidden="true">→</span>
          </>
        )}
      </button>
    </form>
  );
}