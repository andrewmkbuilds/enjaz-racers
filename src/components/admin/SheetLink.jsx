import { useEffect, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { ExternalLink } from "lucide-react";
import { getNewsletterSheet, getSponsorSheet } from "@/lib/server-fns";

export default function SheetLink() {
  const fetchSponsorSheet = useServerFn(getSponsorSheet);
  const fetchNewsletterSheet = useServerFn(getNewsletterSheet);
  const [urls, setUrls] = useState({ enquiries: null, newsletter: null });

  useEffect(() => {
    Promise.all([
      fetchSponsorSheet()
        .then((result) => result?.url || null)
        .catch(() => null),
      fetchNewsletterSheet()
        .then((result) => result?.url || null)
        .catch(() => null),
    ]).then(([enquiries, newsletter]) => setUrls({ enquiries, newsletter }));
  }, [fetchSponsorSheet, fetchNewsletterSheet]);

  const links = [
    { label: "Enquiries sheet", url: urls.enquiries },
    { label: "Newsletter sheet", url: urls.newsletter },
  ].filter((link) => link.url);

  if (links.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-2">
      {links.map((link) => (
        <a
          key={link.label}
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-2 border border-ink/20 px-4 py-3 font-mono text-[10px] uppercase tracking-[0.2em] text-ink transition-colors hover:border-signal hover:bg-ink hover:text-paper"
        >
          {link.label}
          <ExternalLink className="icon-nudge h-3.5 w-3.5" aria-hidden="true" />
        </a>
      ))}
    </div>
  );
}