"use client";

import { useEffect, useCallback } from "react";
import { useStore } from "@/store";

export function useEnergy() {
  const setEnergy = useStore((s) => s.setEnergy);
  const setLayerLoading = useStore((s) => s.setLayerLoading);
  const setLayerError = useStore((s) => s.setLayerError);

  const fetchEnergy = useCallback(async () => {
    setLayerLoading("energy", true);
    try {
      const res = await fetch("/api/energy");
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = await res.json();
      if (json.error) throw new Error(json.error);
      setEnergy(json.data || []);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Fetch failed";
      setLayerError("energy", message);
    }
  }, [setEnergy, setLayerLoading, setLayerError]);

  // Fetch once on mount — static infrastructure data
  useEffect(() => {
    fetchEnergy();
  }, [fetchEnergy]);

  return { refetch: fetchEnergy };
}
