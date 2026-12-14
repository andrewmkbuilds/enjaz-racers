import { useEffect, useState } from "react";
import { base44 } from "@/api/base44Client";
import { Loader2, Plus, Save, Trash2 } from "lucide-react";
import { inputClass } from "@/components/forms/Field";
import { DEFAULT_SITE } from "@/lib/defaults";
import { cn } from "@/lib/utils";

const GROUPS = [
  {
    title: "Homepage hero",
    fields: [
      { name: "hero_eyebrow", label: "Eyebrow label", type: "text" },
      {
        name: "hero_headline",
        label: "Headline",
        type: "textarea",
        rows: 2,
        hint: "Use a line break to split the headline into lines.",
        full: true,
      },
      { name: "hero_subheadline", label: "Supporting text", type: "textarea", rows: 2, full: true },
      { name: "hero_meta_left", label: "Metadata left", type: "text" },
      { name: "hero_meta_right", label: "Metadata right", type: "text" },
    ],
  },
  {
    title: "Introduction",
    fields: [
      { name: "intro_headline", label: "Headline", type: "text", full: true },
      { name: "intro_body", label: "Body", type: "textarea", rows: 4, full: true },
      { name: "intro_body_secondary", label: "Second paragraph", type: "textarea", rows: 3, full: true },
    ],
  },
  {
    title: "About page",
    fields: [
      { name: "about_body", label: "Who we are", type: "textarea", rows: 4, full: true },
      { name: "mission", label: "Mission", type: "textarea", rows: 3 },
      { name: "vision", label: "Vision", type: "textarea", rows: 3 },
    ],
  },
  {
    title: "Contact & footer",
    fields: [
      { name: "location", label: "Location", type: "text" },
      { name: "contact_email", label: "Contact email", type: "text", hint: "Leave blank to hide until confirmed." },
      { name: "contact_phone", label: "Contact phone", type: "text" },
      { name: "footer_description", label: "Footer description", type: "textarea", rows: 2, full: true },
    ],
  },
  {
    title: "Search & sharing",
    fields: [
      { name: "seo_title", label: "Site title", type: "text", full: true },
      { name: "seo_description", label: "Site description", type: "textarea", rows: 2, full: true },
    ],
  },
];

export default function ContentManager() {
  const [recordId, setRecordId] = useState(null);
  const [form, setForm] = useState(DEFAULT_SITE);
  const [socials, setSocials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    let active = true;

    base44.entities.SiteSettings
      .list("-created_date", 1)
      .then((result) => {
        if (!active) return;
        const record = Array.isArray(result) ? result[0] : result?.items?.[0];
        if (record) {
          setRecordId(record.id);
          setForm({ ...DEFAULT_SITE, ...record });
          setSocials(Array.isArray(record.social_links) ? record.social_links : []);
        }
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const setValue = (name, value) => setForm((previous) => ({ ...previous, [name]: value }));

  const updateSocial = (index, key, value) => {
    setSocials((previous) => previous.map((item, i) => (i === index ? { ...item, [key]: value } : item)));
  };

  const handleSave = async (event) => {
    event.preventDefault();
    setSaving(true);
    setMessage("");

    const snapshot = { form, socials };

    const payload = {
      hero_eyebrow: form.hero_eyebrow || "",
      hero_headline: form.hero_headline || "",
      hero_subheadline: form.hero_subheadline || "",
      hero_meta_left: form.hero_meta_left || "",
      hero_meta_right: form.hero_meta_right || "",
      intro_headline: form.intro_headline || "",
      intro_body: form.intro_body || "",
      intro_body_secondary: form.intro_body_secondary || "",
      mission: form.mission || "",
      vision: form.vision || "",
      about_body: form.about_body || "",
      footer_description: form.footer_description || "",
      location: form.location || "",
      contact_email: form.contact_email || "",
      contact_phone: form.contact_phone || "",
      seo_title: form.seo_title || "",
      seo_description: form.seo_description || "",
      social_links: socials.filter((item) => item.platform?.trim() && item.url?.trim()),
    };

    try {
      if (recordId) {
        await base44.entities.SiteSettings.update(recordId, payload);
      } else {
        const created = await base44.entities.SiteSettings.create(payload);
        setRecordId(created.id);
      }
      setMessage("Saved. The website is updated.");
    } catch (error) {
      setForm(snapshot.form);
      setSocials(snapshot.socials);
      setMessage("Could not save. Please try again.");
    }

    setSaving(false);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center border border-ink/10 bg-white py-20 text-ink/70">
        <Loader2 className="h-5 w-5 animate-spin" />
      </div>
    );
  }

  return (
    <form onSubmit={handleSave} className="space-y-8">
      {GROUPS.map((group) => (
        <section key={group.title} className="border border-ink/10 bg-white p-6">
          <h2 className="font-heading text-base font-semibold uppercase tracking-tight text-ink">
            {group.title}
          </h2>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {group.fields.map((field) => (
              <div key={field.name} className={field.full ? "md:col-span-2" : ""}>
                <label className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink/70">
                  {field.label}
                </label>
                <div className="mt-2">
                  {field.type === "textarea" ? (
                    <textarea
                      rows={field.rows || 3}
                      value={form[field.name] || ""}
                      onChange={(event) => setValue(field.name, event.target.value)}
                      className={cn(inputClass, "resize-y")}
                    />
                  ) : (
                    <input
                      value={form[field.name] || ""}
                      onChange={(event) => setValue(field.name, event.target.value)}
                      className={inputClass}
                    />
                  )}
                </div>
                {field.hint ? <p className="mt-1 text-xs text-ink/70">{field.hint}</p> : null}
              </div>
            ))}
          </div>
        </section>
      ))}

      <section className="border border-ink/10 bg-white p-6">
        <div className="flex items-center justify-between">
          <h2 className="font-heading text-base font-semibold uppercase tracking-tight text-ink">
            Social links
          </h2>
          <button
            type="button"
            onClick={() => setSocials((previous) => [...previous, { platform: "", url: "" }])}
            className="inline-flex items-center gap-1.5 border border-ink/15 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-ink/70 transition-colors hover:border-ink hover:text-ink"
          >
            <Plus className="h-3 w-3" />
            Add
          </button>
        </div>

        {socials.length === 0 ? (
          <p className="mt-4 text-sm leading-relaxed text-ink/70">
            No social links published. Add only accounts that belong to the team.
          </p>
        ) : (
          <div className="mt-4 space-y-3">
            {socials.map((social, index) => (
              <div key={index} className="flex flex-wrap gap-2">
                <input
                  value={social.platform || ""}
                  onChange={(event) => updateSocial(index, "platform", event.target.value)}
                  placeholder="Instagram"
                  className={cn(inputClass, "min-w-[140px] flex-1")}
                />
                <input
                  value={social.url || ""}
                  onChange={(event) => updateSocial(index, "url", event.target.value)}
                  placeholder="https://"
                  className={cn(inputClass, "min-w-[200px] flex-[2]")}
                />
                <button
                  type="button"
                  onClick={() => setSocials((previous) => previous.filter((_, i) => i !== index))}
                  className="flex h-[46px] w-[46px] items-center justify-center border border-ink/15 text-ink/70 transition-colors hover:border-destructive hover:text-destructive"
                  aria-label="Remove social link"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 bg-brand px-6 py-3 font-mono text-[10px] uppercase tracking-[0.18em] text-white transition-colors hover:bg-brand/90 disabled:opacity-60"
        >
          {saving ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Save className="h-3.5 w-3.5" />}
          Save content
        </button>
        {message ? (
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/70">{message}</span>
        ) : null}
      </div>
    </form>
  );
}