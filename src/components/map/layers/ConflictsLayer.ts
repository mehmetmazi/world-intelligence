import { ScatterplotLayer } from "@deck.gl/layers";
import { useStore } from "@/store";
import type { ConflictEntity } from "@/store/types";

const CONFLICT_COLORS: Record<string, [number, number, number, number]> = {
  Battles: [255, 0, 0, 220],
  "Violence against civilians": [255, 80, 0, 200],
  "Explosions/Remote violence": [255, 50, 50, 200],
  Protests: [255, 255, 0, 180],
  Riots: [255, 200, 0, 180],
  "Strategic developments": [100, 100, 255, 160],
};

export function useConflictsLayer() {
  const conflicts = useStore((s) => s.conflicts);
  const visible = useStore((s) => s.layers.conflicts?.visible);

  if (!visible || conflicts.length === 0) return null;

  return new ScatterplotLayer<ConflictEntity>({
    id: "conflicts-layer",
    data: conflicts,
    getPosition: (d) => [d.longitude, d.latitude],
    getRadius: 8000,
    getFillColor: (d) =>
      CONFLICT_COLORS[d.eventType] || [255, 51, 51, 180],
    radiusMinPixels: 3,
    radiusMaxPixels: 12,
    pickable: true,
    autoHighlight: true,
    highlightColor: [255, 255, 255, 200],
    stroked: true,
    lineWidthMinPixels: 1,
    getLineColor: [255, 100, 100, 255],
    updateTriggers: {
      getPosition: [conflicts.length],
    },
  });
}
