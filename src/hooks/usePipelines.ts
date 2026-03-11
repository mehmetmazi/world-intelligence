"use client";

import { useEffect, useCallback } from "react";
import { useStore } from "@/store";

export function usePipelines() {
  const setPipelines = useStore((s) => s.setPipelines);
  const setLayerLoading = useStore((s) => s.setLayerLoading);
  const setLayerError = useStore((s) => s.setLayerError);

  const fetchPipelines = useCallback(async () => {
    setLayerLoading("pipelines", true);
    try {
      const res = await fetch("/api/pipelines");
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = await res.json();
      setPipelines(json);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Fetch failed";
      setLayerError("pipelines", message);
    }
  }, [setPipelines, setLayerLoading, setLayerError]);

  useEffect(() => {
    fetchPipelines();
  }, [fetchPipelines]);
}
