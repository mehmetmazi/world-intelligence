import { ScatterplotLayer } from "@deck.gl/layers";
import { useStore } from "@/store";
import type { FireEntity } from "@/store/types";

export function useFiresLayer() {
  const fires = useStore((s) => s.fires);
  const visible = useStore((s) => s.layers.fires?.visible);

  if (!visible || fires.length === 0) return null;

  return new ScatterplotLayer<FireEntity>({
    id: "fires-layer",
    data: fires,
    getPosition: (d) => [d.longitude, d.latitude],
    getRadius: 6000,
    getFillColor: (d) => {
      const bright = d.brightness || 300;
      if (bright > 400) return [255, 30, 0, 220];
      if (bright > 350) return [255, 80, 0, 200];
      return [255, 140, 0, 180];
    },
    radiusMinPixels: 2,
    radiusMaxPixels: 8,
    pickable: true,
    autoHighlight: true,
    highlightColor: [255, 255, 100, 200],
    updateTriggers: {
      getPosition: [fires.length],
    },
  });
}
