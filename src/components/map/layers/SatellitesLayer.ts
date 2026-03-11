import { ScatterplotLayer } from "@deck.gl/layers";
import { useStore } from "@/store";
import type { SatelliteEntity } from "@/store/types";

export function useSatellitesLayer() {
  const satellites = useStore((s) => s.satellites);
  const visible = useStore((s) => s.layers.satellites?.visible);

  if (!visible || satellites.length === 0) return null;

  return new ScatterplotLayer<SatelliteEntity>({
    id: "satellites-layer",
    data: satellites,
    // altitude in km → meters for 3D globe positioning above surface
    getPosition: (d) => [d.longitude, d.latitude, (d.altitude || 0) * 1000],
    getRadius: 80000,
    getFillColor: [255, 204, 51, 230],
    getLineColor: [255, 255, 150, 255],
    lineWidthMinPixels: 1,
    stroked: true,
    radiusMinPixels: 3,
    radiusMaxPixels: 10,
    pickable: true,
    autoHighlight: true,
    highlightColor: [255, 255, 100, 255],
    updateTriggers: {
      getPosition: [Date.now()],
    },
  });
}
