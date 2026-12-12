import { createFileRoute } from "@tanstack/react-router";
import AdminShell from "@/components/admin/AdminShell";
import EntityManager from "@/components/admin/EntityManager";

export const Route = createFileRoute("/_authed/admin/gallery")({
  component: AdminGallery,
});

const FIELDS = [
  { name: "image_url", label: "Photo", type: "image", required: true },
  { name: "title", label: "Title", type: "text", placeholder: "e.g. Race weekend — heat 2" },
  { name: "caption", label: "Caption", type: "textarea", rows: 3 },
  {
    name: "category",
    label: "Category",
    type: "select",
    options: [
      { value: "prototype", label: "Prototype" },
      { value: "event", label: "Race event" },
      { value: "workshop", label: "Workshop" },
      { value: "team", label: "Team" },
    ],
  },
  { name: "order", label: "Display order", type: "number" },
  { name: "published", label: "Published on site", type: "boolean" },
];

function AdminGallery() {
  return (
    <AdminShell
      title="Gallery"
      description="Upload prototypes and race day photos. The first published photo becomes the large feature frame on the home page."
    >
      <EntityManager
        entity="GalleryItem"
        fields={FIELDS}
        titleField="title"
        subtitleField="category"
        sort="order"
        defaults={{ order: 0, published: true, category: "prototype" }}
        emptyTitle="No photos yet"
        emptyDescription="Add the first photo to open the gallery on the home page."
      />
    </AdminShell>
  );
}