import { useCallback, useEffect, useState } from "react";
import { base44 } from "@/api/base44Client";
import { toast } from "sonner";
import { Loader2, Pencil, Plus, Trash2 } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import ImageField from "@/components/admin/ImageField";
import { inputClass } from "@/components/forms/Field";
import { cn } from "@/lib/utils";

function buildForm(fields, record, defaults) {
  const next = {};
  fields.forEach((field) => {
    const value = record ? record[field.name] : defaults?.[field.name];
    if (field.type === "list" || field.type === "imageList") {
      next[field.name] = Array.isArray(value) ? value.join("\n") : value || "";
    } else if (field.type === "boolean") {
      next[field.name] = Boolean(value);
    } else {
      next[field.name] = value ?? "";
    }
  });
  return next;
}

function serialize(fields, form) {
  const payload = {};
  fields.forEach((field) => {
    const value = form[field.name];
    if (field.type === "list" || field.type === "imageList") {
      payload[field.name] = String(value || "")
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean);
    } else if (field.type === "number") {
      payload[field.name] = value === "" || value === null ? 0 : Number(value);
    } else if (field.type === "boolean") {
      payload[field.name] = Boolean(value);
    } else {
      payload[field.name] = typeof value === "string" ? value.trim() : value;
    }
  });
  return payload;
}

export default function EntityManager({ entity, fields, titleField = "name", subtitleField, sort = "order", defaults = {}, emptyTitle, emptyDescription }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(() => buildForm(fields, null, defaults));
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const result = await base44.entities[entity].filter({}, { sort, limit: 200 });
      setItems(Array.isArray(result) ? result : result?.items || []);
    } catch (error) {
      toast.error("Could not load records.");
    } finally {
      setLoading(false);
    }
  }, [entity, sort]);

  useEffect(() => {
    load();
  }, [load]);

  const openCreate = () => {
    setEditing(null);
    setForm(buildForm(fields, null, defaults));
    setOpen(true);
  };

  const openEdit = (record) => {
    setEditing(record);
    setForm(buildForm(fields, record, defaults));
    setOpen(true);
  };

  const setValue = (name, value) => setForm((previous) => ({ ...previous, [name]: value }));

  const handleSave = async (event) => {
    event.preventDefault();
    setSaving(true);
    const previousItems = items;
    const payload = serializeForm();
    if (editing) {
      setItems((current) =>
        current.map((record) => (record.id === editing.id ? { ...record, ...payload } : record))
      );
    }
    try {
      if (editing) {
        await base44.entities[entity].update(editing.id, payload);
        toast.success("Saved");
      } else {
        const created = await base44.entities[entity].create(payload);
        setItems((current) => [...current, created]);
        toast.success("Added");
      }
      setOpen(false);
      await load();
    } catch (error) {
      setItems(previousItems);
      toast.error("Could not save. Check the required fields.");
    } finally {
      setSaving(false);
    }
  };

  const serializeForm = () => {
    const payload = {};
    fields.forEach((field) => {
      const value = form[field.name];
      if (field.type === "list" || field.type === "imageList") {
        payload[field.name] = String(value || "")
          .split("\n")
          .map((line) => line.trim())
          .filter(Boolean);
      } else if (field.type === "number") {
        payload[field.name] = value === "" || value === null ? 0 : Number(value);
      } else if (field.type === "boolean") {
        payload[field.name] = Boolean(value);
      } else {
        payload[field.name] = typeof value === "string" ? value.trim() : value;
      }
    });
    return payload;
  };

  const handleDelete = async () => {
    if (!deleting) return;
    const previousItems = items;
    const target = deleting;
    setDeleting(null);
    setItems((current) => current.filter((record) => record.id !== target.id));
    try {
      await base44.entities[entity].delete(target.id);
      toast.success("Deleted");
      await load();
    } catch (error) {
      setItems(previousItems);
      toast.error("Could not delete that record.");
    }
  };

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink/70">
          {loading ? "Loading" : `${items.length} ${items.length === 1 ? "record" : "records"}`}
        </p>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 bg-ink px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-white transition-colors hover:bg-brand"
        >
          <Plus className="h-3.5 w-3.5" />
          Add
        </button>
      </div>

      <div className="mt-4 border border-ink/10 bg-white">
        {loading ? (
          <div className="flex items-center justify-center py-16 text-ink/70">
            <Loader2 className="h-5 w-5 animate-spin" />
          </div>
        ) : items.length === 0 ? (
          <div className="p-8">
            <p className="font-heading text-lg font-semibold uppercase tracking-tight text-ink">
              {emptyTitle || "Nothing here yet"}
            </p>
            <p className="mt-2 max-w-lg text-sm leading-relaxed text-ink/70">
              {emptyDescription || "Use the Add button to create the first record."}
            </p>
          </div>
        ) : (
          <ul className="divide-y divide-ink/10">
            {items.map((record) => (
              <li key={record.id} className="flex flex-wrap items-center gap-4 px-5 py-4">
                <div className="min-w-0 flex-1">
                  <p className="truncate font-heading text-base font-semibold uppercase tracking-tight text-ink">
                    {record[titleField] || "Untitled"}
                  </p>
                  {subtitleField ? (
                    <p className="mt-0.5 truncate font-mono text-[10px] uppercase tracking-[0.18em] text-ink/70">
                      {record[subtitleField]}
                    </p>
                  ) : null}
                </div>

                {fields.some((field) => field.name === "published") ? (
                  <span
                    className={cn(
                      "px-2 py-1 font-mono text-[9px] uppercase tracking-[0.16em]",
                      record.published ? "bg-signal/15 text-ink" : "bg-ink/10 text-ink/70"
                    )}
                  >
                    {record.published ? "Published" : "Draft"}
                  </span>
                ) : null}

                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => openEdit(record)}
                    className="flex h-9 w-9 items-center justify-center border border-ink/15 text-ink/70 transition-colors hover:border-ink hover:text-ink"
                    aria-label={`Edit ${record[titleField] || "record"}`}
                  >
                    <Pencil className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeleting(record)}
                    className="flex h-9 w-9 items-center justify-center border border-ink/15 text-ink/70 transition-colors hover:border-destructive hover:text-destructive"
                    aria-label={`Delete ${record[titleField] || "record"}`}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[88vh] max-w-2xl overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="font-heading text-xl uppercase tracking-tight">
              {editing ? "Edit record" : "New record"}
            </DialogTitle>
          </DialogHeader>

          <form onSubmit={handleSave} className="space-y-4">
            {fields.map((field) => (
              <div key={field.name}>
                <label className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink/70">
                  {field.label}
                  {field.required ? <span className="ml-1 text-brand-ink">*</span> : null}
                </label>
                <div className="mt-2">
                  {field.type === "textarea" ? (
                    <textarea
                      rows={field.rows || 4}
                      value={form[field.name] || ""}
                      onChange={(event) => setValue(field.name, event.target.value)}
                      className={cn(inputClass, "resize-y")}
                      placeholder={field.placeholder}
                    />
                  ) : field.type === "boolean" ? (
                    <div className="flex items-center gap-3">
                      <Switch
                        checked={Boolean(form[field.name])}
                        onCheckedChange={(checked) => setValue(field.name, checked)}
                      />
                      <span className="text-sm text-ink/70">{form[field.name] ? "On" : "Off"}</span>
                    </div>
                  ) : field.type === "select" ? (
                    <Select
                      value={form[field.name] || undefined}
                      onValueChange={(value) => setValue(field.name, value)}
                    >
                      <SelectTrigger className="h-11 w-full rounded-none border-ink/20 bg-white text-left text-sm text-ink">
                        <SelectValue placeholder="Select" />
                      </SelectTrigger>
                      <SelectContent>
                        {(field.options || []).map((option) => (
                          <SelectItem key={option.value} value={option.value}>
                            {option.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  ) : field.type === "image" ? (
                    <ImageField value={form[field.name]} onChange={(value) => setValue(field.name, value)} />
                  ) : field.type === "list" || field.type === "imageList" ? (
                    <textarea
                      rows={field.rows || 4}
                      value={form[field.name] || ""}
                      onChange={(event) => setValue(field.name, event.target.value)}
                      className={cn(inputClass, "resize-y font-mono text-xs")}
                      placeholder={field.placeholder || "One per line"}
                    />
                  ) : (
                    <input
                      type={field.type === "number" ? "number" : "text"}
                      value={form[field.name] ?? ""}
                      onChange={(event) => setValue(field.name, event.target.value)}
                      className={inputClass}
                      placeholder={field.placeholder}
                    />
                  )}
                </div>
                {field.hint ? <p className="mt-1 text-xs text-ink/70">{field.hint}</p> : null}
              </div>
            ))}

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-ink/70 hover:text-ink"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-2 bg-brand px-5 py-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-white transition-colors hover:bg-brand/90 disabled:opacity-60"
              >
                {saving ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : null}
                Save
              </button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog open={Boolean(deleting)} onOpenChange={(value) => !value && setDeleting(null)}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="font-heading text-lg uppercase tracking-tight">Delete record</DialogTitle>
          </DialogHeader>
          <p className="text-sm leading-relaxed text-ink/70">
            “{deleting?.[titleField] || "This record"}” will be permanently removed.
          </p>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setDeleting(null)}
              className="px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-ink/70 hover:text-ink"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleDelete}
              className="bg-destructive px-5 py-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-white hover:bg-destructive/90"
            >
              Delete
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}