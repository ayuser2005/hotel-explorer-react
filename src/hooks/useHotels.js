import { useCallback, useEffect, useRef, useState } from "react";
import { fetchHotels } from "../api/hotelApi";

export const DEFAULT_FILTERS = {
  search: "",
  location: "",
  minPrice: "",
  maxPrice: "",
  minRating: 0,
  orderBy: "",
  limit: 12,
};


export function useHotels() {
  const [filters, setFiltersState] = useState(DEFAULT_FILTERS);
  const [skip, setSkip] = useState(0);
  const [hotels, setHotels] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const abortRef = useRef(null);

  const load = useCallback(async () => {
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setLoading(true);
    setError(null);

    const params = {
      location: filters.location,
      min_price: filters.minPrice || undefined,
      max_price: filters.maxPrice || undefined,
      min_rating: filters.minRating > 0 ? filters.minRating : undefined,
      order_by: filters.orderBy || undefined,
      search: filters.search || undefined,
      limit: filters.limit,
      skip,
    };

    try {
      const json = await fetchHotels(params, { signal: controller.signal });
      setHotels(json.data || []);
      setTotal(json.count ?? (json.data || []).length);
    } catch (err) {
      if (err.name === "AbortError") return; // superseded by a newer request
      setError(
        "Could not reach the Hotel Search API right now. Check your connection and try again."
      );
      setHotels([]);
      setTotal(0);
    } finally {
      if (abortRef.current === controller) setLoading(false);
    }
  }, [filters, skip]);

  useEffect(() => {
    load();
    return () => abortRef.current?.abort();
    
  }, [load]);

  
  const updateFilters = useCallback((partial) => {
    setFiltersState((prev) => ({ ...prev, ...partial }));
    setSkip(0);
  }, []);

  const resetFilters = useCallback(() => {
    setFiltersState(DEFAULT_FILTERS);
    setSkip(0);
  }, []);

  const nextPage = useCallback(() => {
    setSkip((s) => (s + filters.limit < total ? s + filters.limit : s));
  }, [filters.limit, total]);

  const prevPage = useCallback(() => {
    setSkip((s) => Math.max(0, s - filters.limit));
  }, [filters.limit]);

  return {
    filters,
    updateFilters,
    resetFilters,
    skip,
    nextPage,
    prevPage,
    hotels,
    total,
    loading,
    error,
    reload: load,
  };
}
