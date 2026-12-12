import { createFileRoute } from "@tanstack/react-router";
import AdminShell from "@/components/admin/AdminShell";
import EntityManager from "@/components/admin/EntityManager";

export const Route = createFileRoute("/_authed/admin/engineering")({
  component: AdminEngineering,
});

const FIELDS = [
  { name: "title", label: "Stage title", type: "text", required: true, placeholder: "e.g. Aerodynamics" },
  { name: "stage", label: "Stage number", type: "text", placeholder: "01" },
  { name: "summary", label: "Summary", type: "textarea", rows: 3 },
  { name: "body", label: "Full write-up", type: "textarea", rows: 6, hint: "Optional longer text shown under the summary." },
  { name: "image_url", label: "Main image", type: "image" },
  { name: "gallery", label: "Gallery images", type: "imageList", rows: 3, hint: "One image URL per line." },
  { name: "order", label: "Display order", type: "number" },
  { name: "published", label: "Published on site", type: "boolean" },
];

function AdminEngineering() {
  return (
    <AdminShell
      title="Engineering"
      description="Maintain the engineering journal. Each record becomes a stage section on the engineering page."
    >
      <EntityManager
        entity="EngineeringProject"
        fields={FIELDS}
        titleField="title"
        subtitleField="stage"
        sort="order"
        defaults={{ order: 0, published: false }}
        emptyTitle="No engineering stages yet"
        emptyDescription="Add the first stage to build the engineering journal."
      />
    </AdminShell>
  );
}