import { GeoJsonLayer } from "@deck.gl/layers";
import { useStore } from "@/store";

export function useCablesLayer() {
  const cables = useStore((s) => s.cables);
  const visible = useStore((s) => s.layers.cables?.visible);

  if (!visible || !cables) return null;

  return new GeoJsonLayer({
    id: "cables-layer",
    data: cables as GeoJSON.FeatureCollection,
    lineWidthMinPixels: 1,
    lineWidthMaxPixels: 2,
    getLineColor: [0, 136, 255, 80],
    pickable: true,
    autoHighlight: true,
    highlightColor: [0, 255, 255, 200],
  });
}
