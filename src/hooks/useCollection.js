import { useCallback, useEffect, useState } from "react";
import { base44 } from "@/api/base44Client";

// Collection reads are cached per query so returning to a screen does not
// refetch, and a single "native:refresh" event re-runs them for pull-to-refresh.
const cache = new Map();

export function useCollection(entityName, { sort = "-created_date", limit = 100, filter = null } = {}) {
  const key = JSON.stringify({ entityName, sort, limit, filter });
  const [state, setState] = useState(() => {
    const cached = cache.get(key);
    return cached
      ? { items: cached, loading: false, error: null }
      : { items: [], loading: true, error: null };
  });

  const load = useCallback(async () => {
    setState((previous) => ({ ...previous, loading: true }));
    try {
      const result = await base44.entities[entityName].filter(filter || {}, { sort, limit });
      const items = Array.isArray(result) ? result : result?.items || [];
      cache.set(key, items);
      setState({ items, loading: false, error: null });
      return items;
    } catch (error) {
      setState((previous) => ({ ...previous, loading: false, error }));
      return [];
    }
  }, [key]);

  useEffect(() => {
    load();
  }, [load]);

  useEffect(() => {
    const onRefresh = () => {
      cache.delete(key);
      load();
    };
    window.addEventListener("native:refresh", onRefresh);
    return () => window.removeEventListener("native:refresh", onRefresh);
  }, [key, load]);

  return { ...state, refetch: load };
}