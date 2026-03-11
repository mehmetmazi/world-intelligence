import { ArcLayer, ScatterplotLayer } from "@deck.gl/layers";
import { useStore } from "@/store";
import type { Layer } from "@deck.gl/core";
import type { DistancePoint } from "@/store/types";

export function useDistanceLayers(): Layer[] {
  const points = useStore((s) => s.distancePoints);

  if (points.length === 0) return [];

  const layers: Layer[] = [];

  // Point markers
  layers.push(
    new ScatterplotLayer<DistancePoint>({
      id: "distance-points-layer",
      data: points,
      getPosition: (d) => [d.lng, d.lat],
      getRadius: 8000,
      getFillColor: [0, 255, 170, 180],
      getLineColor: [0, 255, 170, 255],
      radiusMinPixels: 5,
      radiusMaxPixels: 12,
      stroked: true,
      lineWidthMinPixels: 2,
      pickable: false,
      updateTriggers: {
        getPosition: [points.length, ...points.map((p) => `${p.lng},${p.lat}`)],
      },
    })
  );

  // Great-circle arc between the two points
  if (points.length === 2) {
    layers.push(
      new ArcLayer({
        id: "distance-arc-layer",
        data: [{ source: points[0], target: points[1] }],
        getSourcePosition: (d: { source: DistancePoint; target: DistancePoint }) => [
          d.source.lng,
          d.source.lat,
        ],
        getTargetPosition: (d: { source: DistancePoint; target: DistancePoint }) => [
          d.target.lng,
          d.target.lat,
        ],
        getSourceColor: [0, 255, 170, 255],
        getTargetColor: [0, 255, 170, 100],
        getWidth: 2,
        greatCircle: true,
        pickable: false,
        updateTriggers: {
          getSourcePosition: [points[0].lng, points[0].lat],
          getTargetPosition: [points[1].lng, points[1].lat],
        },
      })
    );
  }

  return layers;
}
