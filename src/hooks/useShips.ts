"use client";

import { useEffect, useRef, useCallback } from "react";
import { useStore } from "@/store";
import type { ShipEntity } from "@/store/types";

// Fallback sample data if AIS API has no data yet
function generateSampleShips(): ShipEntity[] {
  const ships: ShipEntity[] = [];
  const routes = [
    { latRange: [30, 40], lngRange: [-5, 35], count: 40, dest: "Mediterranean" },
    { latRange: [49, 52], lngRange: [-5, 5], count: 25, dest: "North Sea" },
    { latRange: [-2, 6], lngRange: [98, 108], count: 35, dest: "Singapore" },
    { latRange: [12, 30], lngRange: [32, 45], count: 20, dest: "Suez Canal" },
    { latRange: [5, 25], lngRange: [108, 122], count: 30, dest: "Hong Kong" },
    { latRange: [35, 55], lngRange: [-50, -10], count: 25, dest: "Atlantic" },
    { latRange: [22, 30], lngRange: [-97, -82], count: 15, dest: "Houston" },
    { latRange: [23, 30], lngRange: [48, 56], count: 20, dest: "Ras Tanura" },
    { latRange: [5, 12], lngRange: [-82, -77], count: 15, dest: "Panama Canal" },
    { latRange: [30, 40], lngRange: [125, 140], count: 20, dest: "Tokyo Bay" },
  ];
  const types = ["Cargo", "Tanker", "Container", "Bulk Carrier", "Passenger", "Fishing", "Tug"];
  const flags = ["PA", "LR", "MH", "HK", "SG", "BS", "MT", "GR", "NO", "GB"];
  let id = 200000000;
  for (const route of routes) {
    for (let i = 0; i < route.count; i++) {
      id++;
      ships.push({
        mmsi: String(id),
        name: `${types[i % types.length].toUpperCase()} ${String(id).slice(-4)}`,
        latitude: route.latRange[0] + Math.random() * (route.latRange[1] - route.latRange[0]),
        longitude: route.lngRange[0] + Math.random() * (route.lngRange[1] - route.lngRange[0]),
        course: Math.random() * 360,
        speed: 5 + Math.random() * 20,
        shipType: types[Math.floor(Math.random() * types.length)],
        destination: route.dest,
        flag: flags[Math.floor(Math.random() * flags.length)],
      });
    }
  }
  return ships;
}

export function useShips() {
  const setShips = useStore((s) => s.setShips);
  const setLayerLoading = useStore((s) => s.setLayerLoading);
  const setLayerError = useStore((s) => s.setLayerError);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const usingSample = useRef(false);

  const fetchShips = useCallback(async () => {
    setLayerLoading("ships", true);
    try {
      const res = await fetch("/api/ships");
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = await res.json();

      if (json.data && json.data.length > 0) {
        // Got real AIS data
        usingSample.current = false;
        setShips(json.data);
      } else if (!usingSample.current) {
        // No AIS data yet, use sample as fallback
        usingSample.current = true;
        setShips(generateSampleShips());
      }
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Fetch failed";
      setLayerError("ships", message);
      // Fallback to sample on error
      if (!usingSample.current) {
        usingSample.current = true;
        setShips(generateSampleShips());
      }
    }
  }, [setShips, setLayerLoading, setLayerError]);

  useEffect(() => {
    fetchShips();
    // Poll every 15s - the server-side WebSocket accumulates positions
    intervalRef.current = setInterval(fetchShips, 15000);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [fetchShips]);
}
