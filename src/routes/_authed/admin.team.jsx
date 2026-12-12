import { createFileRoute } from "@tanstack/react-router";
import AdminShell from "@/components/admin/AdminShell";
import EntityManager from "@/components/admin/EntityManager";

export const Route = createFileRoute("/_authed/admin/team")({
  component: AdminTeam,
});

const FIELDS = [
  { name: "name", label: "Full name", type: "text", required: true, placeholder: "e.g. Sara Al Marri" },
  { name: "role", label: "Role", type: "text", required: true, placeholder: "e.g. Design Lead" },
  { name: "bio", label: "Short biography", type: "textarea", rows: 3 },
  { name: "portrait_url", label: "Portrait", type: "image", hint: "Square or portrait crop works best." },
  { name: "linkedin_url", label: "LinkedIn URL", type: "text" },
  { name: "instagram_url", label: "Instagram URL", type: "text" },
  { name: "order", label: "Display order", type: "number" },
  { name: "published", label: "Published on site", type: "boolean" },
];

function AdminTeam() {
  return (
    <AdminShell
      title="Team"
      description="Add verified team members. Only published profiles appear on the public team page."
    >
      <EntityManager
        entity="TeamMember"
        fields={FIELDS}
        titleField="name"
        subtitleField="role"
        sort="order"
        defaults={{ order: 0, published: false }}
        emptyTitle="No team members yet"
        emptyDescription="Add a member once their details have been verified by the team."
      />
    </AdminShell>
  );
}