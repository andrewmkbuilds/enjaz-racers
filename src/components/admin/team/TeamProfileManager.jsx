import { useCallback, useEffect, useState } from "react";
import { base44 } from "@/api/base44Client";
import { toast } from "sonner";
import { AlertCircle, Loader2, Plus, UserRound } from "lucide-react";
import { Image } from "@/components/ui/image";
import TeamMemberEditor from "@/components/admin/team/TeamMemberEditor";
import { cn } from "@/lib/utils";

function initials(name) {
  return (name || "")
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export default function TeamProfileManager() {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedId, setSelectedId] = useState(null);
  const [creating, setCreating] = useState(false);
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const result = await base44.entities.TeamMember.filter({}, { sort: "order", limit: 200 });
      const items = result?.items ?? (Array.isArray(result) ? result : []);
      setMembers(items);
      return items;
    } catch (error) {
      toast.error("Could not load team profiles.");
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load().then((items) => setSelectedId((current) => current ?? items[0]?.id ?? null));
  }, [load]);

  const active = members.find((member) => member.id === selectedId) || null;

  const handleSave = async (payload) => {
    setSaving(true);
    const previousMembers = members;
    try {
      if (creating || !active) {
        const created = await base44.entities.TeamMember.create(payload);
        setCreating(false);
        setSelectedId(created.id);
        toast.success("Profile created");
      } else {
        setMembers((current) =>
          current.map((member) => (member.id === active.id ? { ...member, ...payload } : member))
        );
        await base44.entities.TeamMember.update(active.id, payload);
        toast.success("Profile saved");
      }
      const items = await load();
      setSelectedId((current) => (items.some((item) => item.id === current) ? current : items[0]?.id ?? null));
    } catch (error) {
      setMembers(previousMembers);
      toast.error("Could not save that profile. Check the name and role.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!active) return;
    try {
      await base44.entities.TeamMember.delete(active.id);
      toast.success("Profile deleted");
      setSelectedId(null);
      const items = await load();
      setSelectedId(items[0]?.id ?? null);
    } catch (error) {
      toast.error("Could not delete that profile.");
    }
  };

  const incomplete = members.filter((member) => !member.portrait_url || !member.bio).length;

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink/70">
          {loading
            ? "Loading"
            : `${members.length} ${members.length === 1 ? "profile" : "profiles"}${
                incomplete > 0 ? ` · ${incomplete} missing a portrait or bio` : " · all complete"
              }`}
        </p>
        <button
          type="button"
          onClick={() => {
            setCreating(true);
            setSelectedId(null);
          }}
          className="inline-flex items-center gap-2 bg-ink px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-white transition-colors hover:bg-brand"
        >
          <Plus className="h-3.5 w-3.5" />
          New member
        </button>
      </div>

      <div className="mt-4 grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="border border-ink/10 bg-white">
            {loading ? (
              <div className="flex items-center justify-center py-16 text-ink/70">
                <Loader2 className="h-5 w-5 animate-spin" />
              </div>
            ) : members.length === 0 ? (
              <div className="p-6">
                <p className="font-heading text-base font-semibold uppercase tracking-tight text-ink">
                  No profiles yet
                </p>
                <p className="mt-2 text-sm leading-relaxed text-ink/70">
                  Create the first profile, then upload a portrait and write the biography.
                </p>
              </div>
            ) : (
              <ul className="divide-y divide-ink/10">
                {members.map((member) => {
                  const isActive = !creating && member.id === selectedId;
                  const needsWork = !member.portrait_url || !member.bio;
                  return (
                    <li key={member.id}>
                      <button
                        type="button"
                        onClick={() => {
                          setCreating(false);
                          setSelectedId(member.id);
                        }}
                        aria-current={isActive ? "true" : undefined}
                        className={cn(
                          "flex w-full items-center gap-3 px-4 py-3 text-left transition-colors",
                          isActive ? "bg-ink" : "hover:bg-paper"
                        )}
                      >
                        <span className="h-12 w-10 shrink-0 overflow-hidden border border-ink/10 bg-paper">
                          {member.portrait_url ? (
                            <Image src={member.portrait_url} alt="" className="h-full w-full" fittingType="fill" />
                          ) : (
                            <span className="flex h-full w-full items-center justify-center font-mono text-[10px] text-ink/70">
                              {initials(member.name) || <UserRound className="h-4 w-4" />}
                            </span>
                          )}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span
                            className={cn(
                              "block truncate font-heading text-sm font-semibold uppercase tracking-tight",
                              isActive ? "text-white" : "text-ink"
                            )}
                          >
                            {member.name || "Untitled"}
                          </span>
                          <span
                            className={cn(
                              "mt-0.5 block truncate font-mono text-[9px] uppercase tracking-[0.16em]",
                              isActive ? "text-white/70" : "text-ink/70"
                            )}
                          >
                            {member.role || "No role set"}
                          </span>
                        </span>
                        {needsWork ? (
                          <AlertCircle
                            className={cn("h-3.5 w-3.5 shrink-0", isActive ? "text-white/70" : "text-brand-ink")}
                            aria-label="Missing a portrait or biography"
                          />
                        ) : null}
                        <span
                          className={cn(
                            "shrink-0 px-1.5 py-0.5 font-mono text-[8px] uppercase tracking-[0.14em]",
                            member.published
                              ? isActive
                                ? "bg-signal text-ink"
                                : "bg-signal/20 text-ink"
                              : isActive
                                ? "bg-white/15 text-white"
                                : "bg-ink/10 text-ink/70"
                          )}
                        >
                          {member.published ? "Live" : "Draft"}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>

        <div className="lg:col-span-8">
          {loading ? (
            <div className="flex items-center justify-center border border-ink/10 bg-white py-24 text-ink/70">
              <Loader2 className="h-5 w-5 animate-spin" />
            </div>
          ) : creating || active ? (
            <TeamMemberEditor
              key={creating ? "new" : active?.id}
              member={creating ? null : active}
              saving={saving}
              onSave={handleSave}
              onDelete={handleDelete}
              onCancel={() => {
                setCreating(false);
                setSelectedId(members[0]?.id ?? null);
              }}
            />
          ) : (
            <div className="border border-ink/10 bg-white p-8">
              <p className="font-heading text-lg font-semibold uppercase tracking-tight text-ink">
                Pick a profile
              </p>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-ink/70">
                Select a member to upload their portrait and write their biography, or start a new profile.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}