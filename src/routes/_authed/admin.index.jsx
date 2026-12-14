import { createFileRoute } from "@tanstack/react-router";
import AdminShell from "@/components/admin/AdminShell";
import EnquiryBoard from "@/components/admin/EnquiryBoard";
import SheetLink from "@/components/admin/SheetLink";

export const Route = createFileRoute("/_authed/admin/")({
  component: AdminHome,
});

function AdminHome() {
  return (
    <AdminShell
      title="Enquiries"
      description="Sponsorship and contact submissions from the website. Update the status as you work through them."
      actions={<SheetLink />}
    >
      <EnquiryBoard />
    </AdminShell>
  );
}