"use client";

import { useEffect, useRef, useCallback } from "react";
import { useStore } from "@/store";
import * as satellite from "satellite.js";

interface TLERecord {
  name: string;
  tle1: string;
  tle2: string;
  satrec: satellite.SatRec;
}

export function useSatellites() {
  const setSatellites = useStore((s) => s.setSatellites);
  const setLayerLoading = useStore((s) => s.setLayerLoading);
  const setLayerError = useStore((s) => s.setLayerError);
  const tleRef = useRef<TLERecord[]>([]);
  const rafRef = useRef<number>(0);
  const lastPropagation = useRef<number>(0);

  const propagate = useCallback(() => {
    const now = Date.now();
    // Propagate at most every 1 second
    if (now - lastPropagation.current < 1000) {
      rafRef.current = requestAnimationFrame(propagate);
      return;
    }
    lastPropagation.current = now;

    const date = new Date();
    const positions = tleRef.current
      .map((rec) => {
        try {
          const posVel = satellite.propagate(rec.satrec, date);
          if (
            !posVel ||
            !posVel.position ||
            typeof posVel.position === "boolean"
          )
            return null;

          const gmst = satellite.gstime(date);
          const pos = posVel.position;
          const geo = satellite.eciToGeodetic(pos, gmst);

          const vel = posVel.velocity;
          let speed = 0;
          if (vel && typeof vel !== "boolean") {
            speed = Math.sqrt(vel.x ** 2 + vel.y ** 2 + vel.z ** 2);
          }

          return {
            noradId: parseInt(rec.tle2.substring(2, 7).trim()),
            name: rec.name,
            longitude: satellite.degreesLong(geo.longitude),
            latitude: satellite.degreesLat(geo.latitude),
            altitude: geo.height,
            velocity: speed,
          };
        } catch {
          return null;
        }
      })
      .filter(Boolean) as {
      noradId: number;
      name: string;
      longitude: number;
      latitude: number;
      altitude: number;
      velocity: number;
    }[];

    setSatellites(positions);
    rafRef.current = requestAnimationFrame(propagate);
  }, [setSatellites]);

  const fetchTLE = useCallback(async () => {
    setLayerLoading("satellites", true);
    try {
      const res = await fetch("/api/satellites");
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = await res.json();
      if (json.error) throw new Error(json.error);

      tleRef.current = (json.data || [])
        .map(
          (item: { name: string; tle1: string; tle2: string }) => {
            try {
              const satrec = satellite.twoline2satrec(item.tle1, item.tle2);
              return { ...item, satrec };
            } catch {
              return null;
            }
          }
        )
        .filter(Boolean) as TLERecord[];

      // Start propagation loop
      propagate();
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Fetch failed";
      setLayerError("satellites", message);
    }
  }, [setLayerLoading, setLayerError, propagate]);

  useEffect(() => {
    fetchTLE();
    // Re-fetch TLE every 2 hours
    const interval = setInterval(fetchTLE, 7200000);
    return () => {
      clearInterval(interval);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [fetchTLE]);
}
