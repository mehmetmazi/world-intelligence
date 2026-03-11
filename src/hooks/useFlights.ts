"use client";

import { useEffect, useRef, useCallback } from "react";
import { useStore } from "@/store";

export function useFlights() {
  const setFlights = useStore((s) => s.setFlights);
  const setLayerLoading = useStore((s) => s.setLayerLoading);
  const setLayerError = useStore((s) => s.setLayerError);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const fetchFlights = useCallback(async () => {
    setLayerLoading("flights", true);
    try {
      const res = await fetch("/api/flights");
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = await res.json();
      if (json.error) throw new Error(json.error);
      setFlights(json.data || []);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Fetch failed";
      setLayerError("flights", message);
    }
  }, [setFlights, setLayerLoading, setLayerError]);

  useEffect(() => {
    fetchFlights();
    intervalRef.current = setInterval(fetchFlights, 15000);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [fetchFlights]);

  return { refetch: fetchFlights };
}
