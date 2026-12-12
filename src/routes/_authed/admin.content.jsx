import { createFileRoute } from "@tanstack/react-router";
import AdminShell from "@/components/admin/AdminShell";
import ContentManager from "@/components/admin/ContentManager";
import EntityManager from "@/components/admin/EntityManager";

export const Route = createFileRoute("/_authed/admin/content")({
  component: AdminContent,
});

const JOURNEY_FIELDS = [
  { name: "title", label: "Stage title", type: "text", required: true },
  { name: "stage_label", label: "Label", type: "text", hint: "Optional date or phase, e.g. 2026." },
  { name: "description", label: "Description", type: "textarea", rows: 3 },
  { name: "order", label: "Display order", type: "number" },
  { name: "published", label: "Published on site", type: "boolean" },
];

function AdminContent() {
  return (
    <AdminShell
      title="Site content"
      description="Edit the words and contact details across the website. Changes appear on the site immediately after saving."
    >
      <div className="space-y-16">
        <ContentManager />

        <section>
          <h2 className="font-heading text-lg font-semibold uppercase tracking-tight text-ink">
            Journey timeline
          </h2>
          <p className="mt-1 text-sm text-ink/70">
            The stages shown on the about page. Add dated entries only for verified milestones.
          </p>
          <div className="mt-5">
            <EntityManager
              entity="JourneyStage"
              fields={JOURNEY_FIELDS}
              titleField="title"
              subtitleField="stage_label"
              sort="order"
              defaults={{ order: 0, published: true }}
              emptyTitle="No timeline entries yet"
              emptyDescription="Add the stages of the project to build the journey timeline."
            />
          </div>
        </section>
      </div>
    </AdminShell>
  );
}