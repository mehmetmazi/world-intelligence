"use client";

import { useEffect, useRef, useCallback } from "react";
import { useStore } from "@/store";

export function useEarthquakes() {
  const setEarthquakes = useStore((s) => s.setEarthquakes);
  const setLayerLoading = useStore((s) => s.setLayerLoading);
  const setLayerError = useStore((s) => s.setLayerError);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const fetchEarthquakes = useCallback(async () => {
    setLayerLoading("earthquakes", true);
    try {
      const res = await fetch("/api/earthquakes");
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = await res.json();
      if (json.error) throw new Error(json.error);
      setEarthquakes(json.data || []);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Fetch failed";
      setLayerError("earthquakes", message);
    }
  }, [setEarthquakes, setLayerLoading, setLayerError]);

  useEffect(() => {
    fetchEarthquakes();
    intervalRef.current = setInterval(fetchEarthquakes, 60000);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [fetchEarthquakes]);

  return { refetch: fetchEarthquakes };
}
