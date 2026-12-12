import { createFileRoute } from "@tanstack/react-router";
import AdminShell from "@/components/admin/AdminShell";
import EntityManager from "@/components/admin/EntityManager";

export const Route = createFileRoute("/_authed/admin/partners")({
  component: AdminPartners,
});

const PARTNER_FIELDS = [
  { name: "name", label: "Company name", type: "text", required: true },
  { name: "tier", label: "Tier", type: "select", options: [
    { value: "title", label: "Title" },
    { value: "gold", label: "Gold" },
    { value: "silver", label: "Silver" },
    { value: "bronze", label: "Bronze" },
  ] },
  { name: "description", label: "Description", type: "textarea", rows: 3 },
  { name: "logo_url", label: "Logo", type: "image", hint: "Transparent PNG works best." },
  { name: "website_url", label: "Website", type: "text", placeholder: "https://" },
  { name: "order", label: "Display order", type: "number" },
  { name: "published", label: "Published on site", type: "boolean" },
];

const TIER_FIELDS = [
  { name: "name", label: "Tier name", type: "text", required: true },
  { name: "amount_label", label: "Amount", type: "text", placeholder: "AED 5,000" },
  { name: "tagline", label: "Tagline", type: "text" },
  { name: "description", label: "Description", type: "textarea", rows: 3 },
  { name: "benefits", label: "Benefits", type: "list", rows: 5, hint: "One benefit per line." },
  { name: "featured", label: "Highlight as lead tier", type: "boolean" },
  { name: "order", label: "Display order", type: "number" },
];

function AdminPartners() {
  return (
    <AdminShell
      title="Partners"
      description="Manage confirmed partners and the sponsorship packages shown on the partners page."
    >
      <div className="space-y-14">
        <section>
          <h2 className="font-heading text-lg font-semibold uppercase tracking-tight text-ink">Our partners</h2>
          <p className="mt-1 text-sm text-ink/70">
            Only add partners once the partnership is confirmed.
          </p>
          <div className="mt-5">
            <EntityManager
              entity="Partner"
              fields={PARTNER_FIELDS}
              titleField="name"
              subtitleField="tier"
              sort="order"
              defaults={{ tier: "silver", order: 0, published: false }}
              emptyTitle="No partners yet"
              emptyDescription="Confirmed partners appear on the partners page once published."
            />
          </div>
        </section>

        <section>
          <h2 className="font-heading text-lg font-semibold uppercase tracking-tight text-ink">
            Sponsorship packages
          </h2>
          <p className="mt-1 text-sm text-ink/70">
            These are the tiers shown to prospective partners. Amounts are starting points.
          </p>
          <div className="mt-5">
            <EntityManager
              entity="SponsorshipTier"
              fields={TIER_FIELDS}
              titleField="name"
              subtitleField="amount_label"
              sort="order"
              defaults={{ order: 0, featured: false }}
              emptyTitle="No packages yet"
              emptyDescription="Add the sponsorship tiers you want to offer."
            />
          </div>
        </section>
      </div>
    </AdminShell>
  );
}