import { ScatterplotLayer, ArcLayer } from "@deck.gl/layers";
import { useStore } from "@/store";
import type { WarSimEntity } from "@/store/types";
import { FACTION_COLORS } from "@/lib/constants";

export function useWarSimLayers() {
  const entities = useStore((s) => s.warSimEntities);
  const visible = useStore((s) => s.layers.warsim?.visible);
  const tick = useStore((s) => s.warSimPlayback.currentTick);

  if (!visible || entities.length === 0) return [];

  const bases = entities.filter(
    (e) => e.type === "base" || e.type === "troops"
  );
  const naval = entities.filter((e) => e.type === "naval");
  const airstrikes = entities.filter((e) => e.type === "airstrike");
  const missiles = entities.filter((e) => e.type === "missile");

  const getFactionColor = (d: WarSimEntity): [number, number, number, number] => {
    const c = FACTION_COLORS[d.faction] || [255, 255, 255];
    return [c[0], c[1], c[2], 200];
  };

  const layers = [];

  // Bases & troops — static positions, faction-colored
  if (bases.length > 0) {
    layers.push(
      new ScatterplotLayer<WarSimEntity>({
        id: "warsim-bases-layer",
        data: bases,
        getPosition: (d) => [d.longitude, d.latitude],
        getRadius: (d) => (d.size || 10) * 1000,
        getFillColor: getFactionColor,
        radiusMinPixels: 4,
        radiusMaxPixels: 18,
        pickable: true,
        autoHighlight: true,
        highlightColor: [255, 255, 255, 200],
        stroked: true,
        lineWidthMinPixels: 1,
        getLineColor: (d) => {
          const c = FACTION_COLORS[d.faction] || [255, 255, 255];
          return [c[0], c[1], c[2], 255];
        },
        updateTriggers: {
          getPosition: [bases.length, tick],
        },
      })
    );
  }

  // Naval — interpolated movement
  if (naval.length > 0) {
    layers.push(
      new ScatterplotLayer<WarSimEntity>({
        id: "warsim-naval-layer",
        data: naval,
        getPosition: (d) => [d.longitude, d.latitude],
        getRadius: (d) => (d.size || 10) * 1000,
        getFillColor: (d) => {
          const c = FACTION_COLORS[d.faction] || [255, 255, 255];
          return [c[0], c[1], c[2], 180];
        },
        radiusMinPixels: 5,
        radiusMaxPixels: 16,
        pickable: true,
        autoHighlight: true,
        highlightColor: [255, 255, 255, 200],
        stroked: true,
        lineWidthMinPixels: 2,
        getLineColor: (d) => {
          const c = FACTION_COLORS[d.faction] || [255, 255, 255];
          return [c[0], c[1], c[2], 255];
        },
        updateTriggers: {
          getPosition: [naval.length, tick],
        },
      })
    );
  }

  // Airstrikes — pulsing scatter
  if (airstrikes.length > 0) {
    // Pulsing effect: radius oscillates based on tick
    const pulsePhase = (tick % 6) / 6; // 0..1
    const pulseFactor = 0.7 + 0.6 * Math.sin(pulsePhase * Math.PI * 2);

    layers.push(
      new ScatterplotLayer<WarSimEntity>({
        id: "warsim-airstrike-layer",
        data: airstrikes,
        getPosition: (d) => [d.longitude, d.latitude],
        getRadius: (d) => (d.size || 25) * 1000 * pulseFactor,
        getFillColor: (d) => {
          const c = FACTION_COLORS[d.faction] || [255, 255, 255];
          return [c[0], c[1], c[2], 100];
        },
        radiusMinPixels: 6,
        radiusMaxPixels: 30,
        pickable: true,
        autoHighlight: true,
        highlightColor: [255, 255, 255, 200],
        stroked: true,
        lineWidthMinPixels: 2,
        getLineColor: (d) => {
          const c = FACTION_COLORS[d.faction] || [255, 255, 255];
          return [c[0], c[1], c[2], 255];
        },
        updateTriggers: {
          getRadius: [tick],
          getPosition: [airstrikes.length, tick],
        },
      })
    );
  }

  // Missiles — great-circle arcs from origin to target
  if (missiles.length > 0) {
    layers.push(
      new ArcLayer<WarSimEntity>({
        id: "warsim-missile-layer",
        data: missiles,
        getSourcePosition: (d) => [
          d.originLongitude ?? d.longitude,
          d.originLatitude ?? d.latitude,
        ],
        getTargetPosition: (d) => [
          d.targetLongitude ?? d.longitude,
          d.targetLatitude ?? d.latitude,
        ],
        getSourceColor: (d) => {
          const c = FACTION_COLORS[d.faction] || [255, 255, 255];
          return [c[0], c[1], c[2], 255];
        },
        getTargetColor: (d) => {
          const c = FACTION_COLORS[d.faction] || [255, 255, 255];
          return [c[0], c[1], c[2], 100];
        },
        getWidth: 2,
        greatCircle: true,
        pickable: true,
        autoHighlight: true,
        highlightColor: [255, 255, 255, 200],
        updateTriggers: {
          getSourcePosition: [missiles.length, tick],
          getTargetPosition: [missiles.length, tick],
        },
      })
    );
  }

  return layers;
}
