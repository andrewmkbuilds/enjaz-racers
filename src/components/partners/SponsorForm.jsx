import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { submitSponsorEnquiry } from "@/lib/server-fns";
import { Check, Loader2 } from "lucide-react";
import Field, { inputClass, fieldBorder } from "@/components/forms/Field";
import { useCollection } from "@/hooks/useCollection";
import { DEFAULT_TIERS } from "@/lib/defaults";
import { cn } from "@/lib/utils";

const EXTRA_INTERESTS = ["In-kind / technical support", "Not sure yet"];

const EMPTY = {
  company_name: "",
  contact_name: "",
  email: "",
  phone: "",
  website: "",
  partnership_interest: "",
  amount: "",
  message: "",
};

export default function SponsorForm() {
  const [form, setForm] = useState(EMPTY);
  const [trap, setTrap] = useState("");
  const [startedAt] = useState(() => Date.now());
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [submitError, setSubmitError] = useState("");

  const sendEnquiry = useServerFn(submitSponsorEnquiry);
  const tiers = useCollection("SponsorshipTier", { sort: "order" });
  const tierList = tiers.items.length > 0 ? tiers.items : DEFAULT_TIERS;
  const interests = [
    ...tierList.map((tier) => (tier.amount_label ? `${tier.name} — ${tier.amount_label}` : tier.name)),
    ...EXTRA_INTERESTS,
  ];

  const update = (key) => (event) => {
    setForm((previous) => ({ ...previous, [key]: event.target.value }));
    setErrors((previous) => ({ ...previous, [key]: undefined }));
  };

  const validate = () => {
    const next = {};
    if (!form.company_name.trim()) next.company_name = "Company name is required.";
    if (!form.contact_name.trim()) next.contact_name = "Contact name is required.";
    if (!form.email.trim()) next.email = "Email is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = "Enter a valid email address.";
    if (!form.message.trim()) next.message = "Tell us a little about what you have in mind.";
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
      await sendEnquiry({
        data: {
          company_name: form.company_name.trim(),
          contact_name: form.contact_name.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          website: form.website.trim(),
          partnership_interest: form.partnership_interest,
          amount: form.amount.trim(),
          message: form.message.trim(),
          company_fax: trap,
          elapsed_ms: Date.now() - startedAt,
        },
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
          Enquiry received
        </h3>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-ink/70">
          Thank you. Your partnership enquiry has been sent to the team and we will come back to you
          with the sponsorship proposal.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 font-mono text-[10px] uppercase tracking-[0.2em] text-brand-ink underline underline-offset-4"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="relative space-y-5">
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
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Company name" name="company_name" required error={errors.company_name} tone="dark">
          <input
            id="company_name"
            value={form.company_name}
            onChange={update("company_name")}
            className={cn(inputClass, fieldBorder(errors.company_name))}
            placeholder="Your organisation"
            autoComplete="organization"
          />
        </Field>

        <Field label="Contact person" name="contact_name" required error={errors.contact_name} tone="dark">
          <input
            id="contact_name"
            value={form.contact_name}
            onChange={update("contact_name")}
            className={cn(inputClass, fieldBorder(errors.contact_name))}
            placeholder="Full name"
            autoComplete="name"
          />
        </Field>

        <Field label="Email" name="email" required error={errors.email} tone="dark">
          <input
            id="email"
            type="email"
            value={form.email}
            onChange={update("email")}
            className={cn(inputClass, fieldBorder(errors.email))}
            placeholder="you@company.com"
            autoComplete="email"
          />
        </Field>

        <Field label="Phone" name="phone" error={errors.phone} tone="dark">
          <input
            id="phone"
            type="tel"
            value={form.phone}
            onChange={update("phone")}
            className={cn(inputClass, fieldBorder(errors.phone))}
            placeholder="+971"
            autoComplete="tel"
          />
        </Field>

        <Field label="Company website" name="website" error={errors.website} tone="dark">
          <input
            id="website"
            value={form.website}
            onChange={update("website")}
            className={cn(inputClass, fieldBorder(errors.website))}
            placeholder="https://"
          />
        </Field>

        <Field label="Proposed amount" name="amount" hint="optional" tone="dark">
          <input
            id="amount"
            value={form.amount}
            onChange={update("amount")}
            className={inputClass}
            placeholder="AED"
          />
        </Field>
      </div>

      <Field label="Partnership interest" name="partnership_interest" tone="dark">
        <Select
          value={form.partnership_interest || undefined}
          onValueChange={(value) => {
            setForm((previous) => ({ ...previous, partnership_interest: value }));
            setErrors((previous) => ({ ...previous, partnership_interest: undefined }));
          }}
        >
          <SelectTrigger
            id="partnership_interest"
            className="h-[46px] w-full rounded-none border-ink/20 bg-white text-left text-sm text-ink"
          >
            <SelectValue placeholder="Select a package" />
          </SelectTrigger>
          <SelectContent>
            {interests.map((interest) => (
              <SelectItem key={interest} value={interest}>
                {interest}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </Field>

      <Field label="Message" name="message" required error={errors.message} tone="dark">
        <textarea
          id="message"
          rows={5}
          value={form.message}
          onChange={update("message")}
          className={cn(inputClass, "resize-y", fieldBorder(errors.message))}
          placeholder="What would you like to achieve through a partnership?"
        />
      </Field>

      {submitError ? <p className="text-sm text-destructive-soft">{submitError}</p> : null}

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
            Submit enquiry
            <span aria-hidden="true">→</span>
          </>
        )}
      </button>

      <p className="text-xs leading-relaxed text-white/75">
        Your details are stored so the team can respond to your enquiry. We do not share them with
        anyone else.
      </p>
    </form>
  );
}