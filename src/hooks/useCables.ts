"use client";

import { useEffect, useCallback } from "react";
import { useStore } from "@/store";

export function useCables() {
  const setCables = useStore((s) => s.setCables);
  const setLayerLoading = useStore((s) => s.setLayerLoading);
  const setLayerError = useStore((s) => s.setLayerError);

  const fetchCables = useCallback(async () => {
    setLayerLoading("cables", true);
    try {
      const res = await fetch("/api/cables");
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = await res.json();
      if (json.error && !json.features) throw new Error(json.error);
      setCables(json);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Fetch failed";
      setLayerError("cables", message);
    }
  }, [setCables, setLayerLoading, setLayerError]);

  useEffect(() => {
    fetchCables();
  }, [fetchCables]);
}
