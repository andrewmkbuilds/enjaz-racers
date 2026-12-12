import { useEffect, useState } from "react";
import { base44 } from "@/api/base44Client";

export function useCollection(entityName, { sort = "-created_date", limit = 100, filter = null } = {}) {
  const [state, setState] = useState({ items: [], loading: true, error: null });
  const key = JSON.stringify({ entityName, sort, limit, filter });

  useEffect(() => {
    let active = true;
    setState((previous) => ({ ...previous, loading: true }));

    base44.entities[entityName]
      .filter(filter || {}, { sort, limit })
      .then((result) => {
        if (!active) return;
        const items = Array.isArray(result) ? result : result?.items || [];
        setState({ items, loading: false, error: null });
      })
      .catch((error) => {
        if (!active) return;
        setState({ items: [], loading: false, error });
      });

    return () => {
      active = false;
    };
  }, [key]);

  return state;
}