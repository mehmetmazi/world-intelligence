"use client";

import { useEffect } from "react";
import GlobeMap from "./map/GlobeMap";
import HudPanel from "./hud/HudPanel";
import EntityInspector from "./hud/EntityInspector";
import { useFlights } from "@/hooks/useFlights";
import { useShips } from "@/hooks/useShips";
import { useSatellites } from "@/hooks/useSatellites";
import { useEarthquakes } from "@/hooks/useEarthquakes";
import { useFires } from "@/hooks/useFires";
import { useConflicts } from "@/hooks/useConflicts";
import { useCables } from "@/hooks/useCables";
import { useEnergy } from "@/hooks/useEnergy";
import { usePipelines } from "@/hooks/usePipelines";
import { useWarSim } from "@/hooks/useWarSim";
import { useStore } from "@/store";
import WarSimControls from "./hud/WarSimControls";
import DistanceCalculator from "./hud/DistanceCalculator";

export default function Dashboard() {
  // Initialize all data hooks
  useFlights();
  useShips();
  useSatellites();
  useEarthquakes();
  useFires();
  useConflicts();
  useCables();
  useEnergy();
  usePipelines();
  useWarSim();

  // Keyboard shortcuts: 1-9 toggle layers, d = distance tool
  const toggleLayer = useStore((s) => s.toggleLayer);
  const setSelectedEntity = useStore((s) => s.setSelectedEntity);
  const setDistanceToolActive = useStore((s) => s.setDistanceToolActive);
  const clearDistancePoints = useStore((s) => s.clearDistancePoints);

  useEffect(() => {
    const layerKeys: Record<string, string> = {
      "1": "flights",
      "2": "ships",
      "3": "satellites",
      "4": "earthquakes",
      "5": "fires",
      "6": "conflicts",
      "7": "cables",
      "8": "energy",
      "9": "warsim",
      "0": "pipelines",
    };

    function handleKeyDown(e: KeyboardEvent) {
      if (layerKeys[e.key]) {
        toggleLayer(layerKeys[e.key]);
      }
      if (e.key === "d" || e.key === "D") {
        const nextActive = !useStore.getState().distanceToolActive;
        setDistanceToolActive(nextActive);
        if (nextActive) {
          clearDistancePoints();
        }
      }
      if (e.key === "Escape") {
        setSelectedEntity(null);
        setDistanceToolActive(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [toggleLayer, setSelectedEntity, setDistanceToolActive, clearDistancePoints]);

  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        position: "relative",
        background: "#000",
        overflow: "hidden",
      }}
    >
      <GlobeMap />
      <HudPanel />
      <EntityInspector />
      <WarSimControls />
      <DistanceCalculator />

      {/* Scanline effect overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          background:
            "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,255,170,0.015) 2px, rgba(0,255,170,0.015) 4px)",
          zIndex: 200,
        }}
      />
    </div>
  );
}
