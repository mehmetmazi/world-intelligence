"use client";

import { useEffect, useRef, useCallback } from "react";
import { useStore } from "@/store";

export function useFires() {
  const setFires = useStore((s) => s.setFires);
  const setLayerLoading = useStore((s) => s.setLayerLoading);
  const setLayerError = useStore((s) => s.setLayerError);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const fetchFires = useCallback(async () => {
    setLayerLoading("fires", true);
    try {
      const res = await fetch("/api/fires");
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = await res.json();
      if (json.error) throw new Error(json.error);
      setFires(json.data || []);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Fetch failed";
      setLayerError("fires", message);
    }
  }, [setFires, setLayerLoading, setLayerError]);

  useEffect(() => {
    fetchFires();
    intervalRef.current = setInterval(fetchFires, 300000);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [fetchFires]);

  return { refetch: fetchFires };
}
