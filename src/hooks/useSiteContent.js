import { useEffect, useState } from "react";
import { base44 } from "@/api/base44Client";
import { DEFAULT_SITE } from "@/lib/defaults";

let cache = null;

function clean(record) {
  if (!record) return {};
  return Object.entries(record).reduce((acc, [key, value]) => {
    const isEmpty =
      value === null ||
      value === undefined ||
      (typeof value === "string" && value.trim() === "") ||
      (Array.isArray(value) && value.length === 0);
    if (!isEmpty) acc[key] = value;
    return acc;
  }, {});
}

export function useSiteContent() {
  const [content, setContent] = useState(cache || DEFAULT_SITE);

  useEffect(() => {
    let active = true;
    base44.entities.SiteSettings.list("-created_date", 1)
      .then((result) => {
        if (!active) return;
        const record = Array.isArray(result) ? result[0] : result?.items?.[0];
        const merged = { ...DEFAULT_SITE, ...clean(record) };
        cache = merged;
        setContent(merged);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  return content;
}