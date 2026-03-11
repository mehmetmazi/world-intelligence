import { GeoJsonLayer } from "@deck.gl/layers";
import { useStore } from "@/store";

export function usePipelinesLayer() {
  const pipelines = useStore((s) => s.pipelines);
  const visible = useStore((s) => s.layers.pipelines?.visible);

  if (!visible || !pipelines) return null;

  return new GeoJsonLayer({
    id: "pipelines-layer",
    data: pipelines as GeoJSON.FeatureCollection,
    lineWidthMinPixels: 2,
    lineWidthMaxPixels: 6,
    getLineColor: [255, 140, 0, 160],
    pickable: true,
    autoHighlight: true,
    highlightColor: [255, 200, 50, 220],
  });
}
