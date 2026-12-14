import { useCallback, useEffect, useState } from "react";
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

  const load = useCallback(async () => {
    try {
      const result = await base44.entities.SiteSettings.list("-created_date", 1);
      const record = Array.isArray(result) ? result[0] : result?.items?.[0];
      const merged = { ...DEFAULT_SITE, ...clean(record) };
      cache = merged;
      setContent(merged);
      return merged;
    } catch (error) {
      return cache || DEFAULT_SITE;
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  useEffect(() => {
    const onRefresh = () => {
      cache = null;
      load();
    };
    window.addEventListener("native:refresh", onRefresh);
    return () => window.removeEventListener("native:refresh", onRefresh);
  }, [load]);

  return content;
}