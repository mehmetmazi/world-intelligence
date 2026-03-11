"use client";

import { useEffect, useRef, useCallback } from "react";
import { useStore } from "@/store";
import { generateScenario } from "@/lib/warSimScenario";
import { WAR_SIM_PHASES } from "@/lib/constants";
import type { WarSimEntity } from "@/store/types";

export function useWarSim() {
  const setWarSimEntities = useStore((s) => s.setWarSimEntities);
  const warSimPlayback = useStore((s) => s.warSimPlayback);
  const setWarSimPlayback = useStore((s) => s.setWarSimPlayback);
  const visible = useStore((s) => s.layers.warsim?.visible);

  const allEntities = useRef<WarSimEntity[]>([]);
  const rafRef = useRef<number>(0);
  const lastTick = useRef<number>(0);
  const initialized = useRef(false);

  // Load scenario data on first visibility
  useEffect(() => {
    if (!visible || initialized.current) return;
    initialized.current = true;
    allEntities.current = generateScenario();
    // Show Phase 0 entities immediately
    const phase0 = allEntities.current.filter((e) => e.spawnTick <= 0);
    setWarSimEntities(phase0);
  }, [visible, setWarSimEntities]);

  // Filter active entities for current tick and interpolate positions
  const updateEntities = useCallback(
    (tick: number) => {
      const active = allEntities.current
        .filter(
          (e) =>
            e.spawnTick <= tick &&
            (e.destroyTick === undefined || e.destroyTick > tick)
        )
        .map((e) => {
          // Interpolate naval positions toward targets
          if (
            e.type === "naval" &&
            e.targetLatitude !== undefined &&
            e.targetLongitude !== undefined
          ) {
            const totalTicks =
              (e.destroyTick ?? e.spawnTick + 20) - e.spawnTick;
            const elapsed = Math.min(tick - e.spawnTick, totalTicks);
            const t = totalTicks > 0 ? elapsed / totalTicks : 0;
            const startLat = allEntities.current.find(
              (orig) => orig.id === e.id
            )!.latitude;
            const startLng = allEntities.current.find(
              (orig) => orig.id === e.id
            )!.longitude;
            return {
              ...e,
              latitude: startLat + (e.targetLatitude - startLat) * t,
              longitude: startLng + (e.targetLongitude - startLng) * t,
              status: t > 0 ? ("moving" as const) : e.status,
            };
          }
          return e;
        });

      // Determine phase
      let phase = 0;
      if (tick > 45) phase = 5;
      else if (tick > 35) phase = 4;
      else if (tick > 25) phase = 3;
      else if (tick > 15) phase = 2;
      else if (tick > 5) phase = 1;

      setWarSimEntities(active);
      setWarSimPlayback({
        currentTick: tick,
        phase,
        phaseLabel: WAR_SIM_PHASES[phase] || "UNKNOWN",
      });
    },
    [setWarSimEntities, setWarSimPlayback]
  );

  // Animation loop
  const animate = useCallback(() => {
    const now = Date.now();
    const playback = useStore.getState().warSimPlayback;

    if (!playback.playing) {
      rafRef.current = requestAnimationFrame(animate);
      return;
    }

    if (now - lastTick.current >= playback.speed) {
      lastTick.current = now;
      const nextTick = playback.currentTick + 1;

      if (nextTick > playback.maxTick) {
        // Loop back or stop
        setWarSimPlayback({ playing: false });
      } else {
        updateEntities(nextTick);
      }
    }

    rafRef.current = requestAnimationFrame(animate);
  }, [updateEntities, setWarSimPlayback]);

  // Start/stop RAF loop based on visibility
  useEffect(() => {
    if (!visible) {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      return;
    }

    rafRef.current = requestAnimationFrame(animate);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [visible, animate]);

  // When scrubber is used (external tick change), update entities
  useEffect(() => {
    if (!visible || !initialized.current) return;
    updateEntities(warSimPlayback.currentTick);
    // Only run when currentTick changes externally (scrubber)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}
