import { useEffect, useState } from "react";
import { Loader2, Trash2 } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import PortraitUploader from "@/components/admin/team/PortraitUploader";
import { inputClass } from "@/components/forms/Field";
import { cn } from "@/lib/utils";

const BIO_MAX = 900;

const EMPTY = {
  name: "",
  role: "",
  class_section: "",
  email: "",
  portfolio_url: "",
  bio: "",
  portrait_url: "",
  linkedin_url: "",
  instagram_url: "",
  order: 0,
  published: false,
};

function toForm(member) {
  if (!member) return EMPTY;
  return {
    ...EMPTY,
    name: member.name ?? "",
    role: member.role ?? "",
    class_section: member.class_section ?? "",
    email: member.email ?? "",
    portfolio_url: member.portfolio_url ?? "",
    bio: member.bio ?? "",
    portrait_url: member.portrait_url ?? "",
    linkedin_url: member.linkedin_url ?? "",
    instagram_url: member.instagram_url ?? "",
    order: member.order ?? 0,
    published: Boolean(member.published),
  };
}

export default function TeamMemberEditor({ member, saving, onSave, onDelete, onCancel }) {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [confirming, setConfirming] = useState(false);

  useEffect(() => {
    setForm(toForm(member));
    setErrors({});
  }, [member]);

  const setValue = (key, value) => {
    setForm((previous) => ({ ...previous, [key]: value }));
    setErrors((previous) => ({ ...previous, [key]: undefined }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const next = {};
    if (!form.name.trim()) next.name = "Add the member's name.";
    if (!form.role.trim()) next.role = "Add their role on the team.";
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    onSave({
      name: form.name.trim(),
      role: form.role.trim(),
      class_section: form.class_section.trim(),
      email: form.email.trim(),
      portfolio_url: form.portfolio_url.trim(),
      bio: form.bio.trim(),
      portrait_url: form.portrait_url || "",
      linkedin_url: form.linkedin_url.trim(),
      instagram_url: form.instagram_url.trim(),
      order: Number(form.order) || 0,
      published: Boolean(form.published),
    });
  };

  return (
    <form onSubmit={handleSubmit} className="border border-ink/10 bg-white">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/10 px-5 py-4">
        <div>
          <p className="font-heading text-base font-semibold uppercase tracking-tight text-ink">
            {form.name || "New team member"}
          </p>
          <p className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.18em] text-ink/70">
            {form.published ? "Live on the team page" : "Draft, hidden from the site"}
          </p>
        </div>
        <label className="flex items-center gap-2.5">
          <Switch checked={Boolean(form.published)} onCheckedChange={(checked) => setValue("published", checked)} />
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/70">
            {form.published ? "Published" : "Draft"}
          </span>
        </label>
      </div>

      <div className="grid gap-6 px-5 py-6 md:grid-cols-[200px_1fr] md:px-6">
        <div>
          <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-ink/70">Portrait</p>
          <PortraitUploader
            value={form.portrait_url}
            name={form.name}
            onChange={(value) => setValue("portrait_url", value)}
          />
        </div>

        <div className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="team-name" className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink/70">
                Full name <span className="text-brand-ink">*</span>
              </label>
              <input
                id="team-name"
                value={form.name}
                onChange={(event) => setValue("name", event.target.value)}
                placeholder="e.g. Sara Al Marri"
                className={cn(inputClass, "mt-2", errors.name && "border-destructive")}
              />
              {errors.name ? <p className="mt-1.5 text-xs text-destructive">{errors.name}</p> : null}
            </div>

            <div>
              <label htmlFor="team-role" className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink/70">
                Role <span className="text-brand-ink">*</span>
              </label>
              <input
                id="team-role"
                value={form.role}
                onChange={(event) => setValue("role", event.target.value)}
                placeholder="e.g. Design Lead"
                className={cn(inputClass, "mt-2", errors.role && "border-destructive")}
              />
              {errors.role ? <p className="mt-1.5 text-xs text-destructive">{errors.role}</p> : null}
            </div>
          </div>

          <div>
            <div className="flex items-baseline justify-between gap-3">
              <label htmlFor="team-bio" className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink/70">
                Biography
              </label>
              <span className="font-mono text-[9px] tracking-[0.12em] text-ink/70">
                {form.bio.length} / {BIO_MAX}
              </span>
            </div>
            <textarea
              id="team-bio"
              rows={7}
              maxLength={BIO_MAX}
              value={form.bio}
              onChange={(event) => setValue("bio", event.target.value)}
              placeholder="Two to four sentences on their role in the programme, the engineering discipline they own, and one concrete contribution or result."
              className={cn(inputClass, "mt-2 resize-y leading-relaxed")}
            />
            <p className="mt-1.5 text-xs leading-relaxed text-ink/70">
              Write in third person, lead with their role on the car, and keep claims to what the team can verify.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label htmlFor="team-class" className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink/70">
                Class section
              </label>
              <input
                id="team-class"
                value={form.class_section}
                onChange={(event) => setValue("class_section", event.target.value)}
                placeholder="e.g. 8L"
                className={cn(inputClass, "mt-2")}
              />
            </div>
            <div>
              <label htmlFor="team-email" className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink/70">
                Email
              </label>
              <input
                id="team-email"
                type="email"
                value={form.email}
                onChange={(event) => setValue("email", event.target.value)}
                placeholder="name@ihsdubai.org"
                className={cn(inputClass, "mt-2")}
              />
              <p className="mt-1.5 text-xs leading-relaxed text-ink/70">
                Used only for the Contact button. The address is never printed on the card.
              </p>
            </div>
            <div>
              <label htmlFor="team-portfolio" className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink/70">
                Portfolio URL
              </label>
              <input
                id="team-portfolio"
                value={form.portfolio_url}
                onChange={(event) => setValue("portfolio_url", event.target.value)}
                placeholder="https://example.com"
                className={cn(inputClass, "mt-2")}
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="team-linkedin" className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink/70">
                LinkedIn URL
              </label>
              <input
                id="team-linkedin"
                value={form.linkedin_url}
                onChange={(event) => setValue("linkedin_url", event.target.value)}
                placeholder="https://linkedin.com/in/…"
                className={cn(inputClass, "mt-2")}
              />
            </div>
            <div>
              <label htmlFor="team-instagram" className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink/70">
                Instagram URL
              </label>
              <input
                id="team-instagram"
                value={form.instagram_url}
                onChange={(event) => setValue("instagram_url", event.target.value)}
                placeholder="https://instagram.com/…"
                className={cn(inputClass, "mt-2")}
              />
            </div>
          </div>

          <div className="max-w-[160px]">
            <label htmlFor="team-order" className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink/70">
              Display order
            </label>
            <input
              id="team-order"
              type="number"
              value={form.order}
              onChange={(event) => setValue("order", event.target.value)}
              className={cn(inputClass, "mt-2")}
            />
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-ink/10 px-5 py-4 md:px-6">
        {member ? (
          <button
            type="button"
            onClick={() => setConfirming(true)}
            className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-destructive transition-colors hover:text-destructive/80"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Delete profile
          </button>
        ) : (
          <span />
        )}

        <div className="flex items-center gap-2">
          {member ? null : (
            <button
              type="button"
              onClick={onCancel}
              className="px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-ink/70 hover:text-ink"
            >
              Cancel
            </button>
          )}
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 bg-brand px-5 py-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-white transition-colors hover:bg-brand/90 disabled:opacity-60"
          >
            {saving ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : null}
            {member ? "Save profile" : "Create profile"}
          </button>
        </div>
      </div>

      <Dialog open={confirming} onOpenChange={setConfirming}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="font-heading text-lg uppercase tracking-tight">Delete profile</DialogTitle>
          </DialogHeader>
          <p className="text-sm leading-relaxed text-ink/70">
            “{member?.name}” will be removed from the team page permanently.
          </p>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setConfirming(false)}
              className="px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-ink/70 hover:text-ink"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => {
                setConfirming(false);
                onDelete();
              }}
              className="bg-destructive px-5 py-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-white hover:bg-destructive/90"
            >
              Delete
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </form>
  );
}