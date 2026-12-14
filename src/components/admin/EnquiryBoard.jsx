import { useEffect, useState } from "react";
import { base44 } from "@/api/base44Client";
import { toast } from "sonner";
import { Loader2, Trash2 } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const STATUS_OPTIONS = ["new", "contacted", "closed"];

function useRecords(entity) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    try {
      const result = await base44.entities[entity].filter({}, { sort: "-created_date", limit: 200 });
      setItems(Array.isArray(result) ? result : result?.items || []);
    } catch (error) {
      toast.error("Could not load enquiries.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, [entity]);

  const removeLocally = (id) => setItems((current) => current.filter((record) => record.id !== id));

  return { items, loading, reload: load, removeLocally };
}

function EnquiryCard({ record, entity, onChanged, onRemoved, title, meta, message }) {
  const [status, setStatus] = useState(record.status || "new");
  const [saving, setSaving] = useState(false);

  const updateStatus = async (value) => {
    const previousStatus = status;
    setStatus(value);
    setSaving(true);
    try {
      await base44.entities[entity].update(record.id, { status: value });
      toast.success("Status updated");
    } catch (error) {
      setStatus(previousStatus);
      toast.error("Could not update status.");
      onChanged();
    } finally {
      setSaving(false);
    }
  };

  const remove = async () => {
    onRemoved(record.id);
    try {
      await base44.entities[entity].delete(record.id);
      toast.success("Enquiry deleted");
    } catch (error) {
      toast.error("Could not delete that enquiry.");
      onChanged();
    }
  };

  return (
    <article className="border border-ink/10 bg-white p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="font-heading text-base font-semibold uppercase tracking-tight text-ink">{title}</h3>
          <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-ink/70">{meta}</p>
        </div>
        <div className="flex items-center gap-2">
          {saving ? <Loader2 className="h-3.5 w-3.5 animate-spin text-ink/70" /> : null}
          <Select value={status} onValueChange={updateStatus}>
            <SelectTrigger
              className="h-11 w-[132px] rounded-none border-ink/20 bg-white text-xs text-ink"
              aria-label="Enquiry status"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {STATUS_OPTIONS.map((option) => (
                <SelectItem key={option} value={option}>
                  {option}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <button
            type="button"
            onClick={remove}
            className="flex h-11 w-11 items-center justify-center border border-ink/15 text-ink/70 transition-colors hover:border-destructive hover:text-destructive"
            aria-label="Delete enquiry"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
      <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-ink/70">{message}</p>
    </article>
  );
}

export default function EnquiryBoard() {
  const sponsors = useRecords("SponsorEnquiry");
  const contacts = useRecords("ContactMessage");

  return (
    <Tabs defaultValue="sponsorship">
      <TabsList className="bg-ink/5">
        <TabsTrigger value="sponsorship" className="font-mono text-[10px] uppercase tracking-[0.16em]">
          Sponsorship ({sponsors.items.length})
        </TabsTrigger>
        <TabsTrigger value="contact" className="font-mono text-[10px] uppercase tracking-[0.16em]">
          Contact ({contacts.items.length})
        </TabsTrigger>
      </TabsList>

      <TabsContent value="sponsorship" className="mt-6 space-y-3">
        {sponsors.loading ? (
          <div className="flex justify-center py-12 text-ink/70">
            <Loader2 className="h-5 w-5 animate-spin" />
          </div>
        ) : sponsors.items.length === 0 ? (
          <p className="border border-ink/10 bg-white p-6 text-sm text-ink/70">
            No sponsorship enquiries yet. Submissions from the partners page appear here.
          </p>
        ) : (
          sponsors.items.map((record) => (
            <EnquiryCard
              key={record.id}
              record={record}
              entity="SponsorEnquiry"
              onChanged={sponsors.reload}
              onRemoved={sponsors.removeLocally}
              title={record.company_name}
              meta={[record.contact_name, record.email, record.phone, record.amount]
                .filter(Boolean)
                .join(" · ")}
              message={record.message}
            />
          ))
        )}
      </TabsContent>

      <TabsContent value="contact" className="mt-6 space-y-3">
        {contacts.loading ? (
          <div className="flex justify-center py-12 text-ink/70">
            <Loader2 className="h-5 w-5 animate-spin" />
          </div>
        ) : contacts.items.length === 0 ? (
          <p className="border border-ink/10 bg-white p-6 text-sm text-ink/70">
            No contact messages yet. Submissions from the contact page appear here.
          </p>
        ) : (
          contacts.items.map((record) => (
            <EnquiryCard
              key={record.id}
              record={record}
              entity="ContactMessage"
              onChanged={contacts.reload}
              onRemoved={contacts.removeLocally}
              title={record.name}
              meta={`${record.category} · ${record.email}`}
              message={record.message}
            />
          ))
        )}
      </TabsContent>
    </Tabs>
  );
}