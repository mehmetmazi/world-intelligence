import { ScatterplotLayer } from "@deck.gl/layers";
import { useStore } from "@/store";
import type { EarthquakeEntity } from "@/store/types";

export function useEarthquakesLayer() {
  const earthquakes = useStore((s) => s.earthquakes);
  const visible = useStore((s) => s.layers.earthquakes?.visible);

  if (!visible || earthquakes.length === 0) return null;

  return new ScatterplotLayer<EarthquakeEntity>({
    id: "earthquakes-layer",
    data: earthquakes,
    getPosition: (d) => [d.longitude, d.latitude],
    getRadius: (d) => Math.pow(2, d.magnitude) * 2000,
    getFillColor: (d) => {
      if (d.magnitude >= 6) return [255, 0, 0, 220];
      if (d.magnitude >= 4.5) return [255, 140, 0, 200];
      return [255, 255, 0, 180];
    },
    radiusMinPixels: 4,
    radiusMaxPixels: 50,
    pickable: true,
    autoHighlight: true,
    highlightColor: [255, 255, 255, 200],
    stroked: true,
    lineWidthMinPixels: 1,
    getLineColor: [255, 100, 0, 255],
    updateTriggers: {
      getPosition: [earthquakes.length],
      getRadius: [earthquakes.length],
      getFillColor: [earthquakes.length],
    },
  });
}
