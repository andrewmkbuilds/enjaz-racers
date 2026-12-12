import { createFileRoute } from "@tanstack/react-router";
import AdminShell from "@/components/admin/AdminShell";
import TeamProfileManager from "@/components/admin/team/TeamProfileManager";

export const Route = createFileRoute("/_authed/admin/team")({
  component: AdminTeam,
});

function AdminTeam() {
  return (
    <AdminShell
      title="Team profiles"
      description="Upload a portrait and write the biography for each member. Only published profiles appear on the public team page."
    >
      <TeamProfileManager />
    </AdminShell>
  );
}