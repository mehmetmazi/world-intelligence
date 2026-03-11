import { ScatterplotLayer } from "@deck.gl/layers";
import { useStore } from "@/store";
import type { EnergyEntity } from "@/store/types";

export function useEnergyLayer() {
  const energy = useStore((s) => s.energy);
  const visible = useStore((s) => s.layers.energy?.visible);

  if (!visible || energy.length === 0) return null;

  return new ScatterplotLayer<EnergyEntity>({
    id: "energy-layer",
    data: energy,
    getPosition: (d) => [d.longitude, d.latitude],
    getRadius: (d) => {
      // Larger radius for major fields, medium for refineries, smaller for platforms
      switch (d.type) {
        case "oil_field":
          return 80000;
        case "refinery":
          return 50000;
        case "platform":
          return 35000;
        default:
          return 40000;
      }
    },
    getFillColor: (d) => {
      // Distinct colors per facility type within the purple family
      switch (d.type) {
        case "refinery":
          return [168, 85, 247, 200]; // Vivid purple
        case "oil_field":
          return [217, 119, 6, 200]; // Amber/gold for fields
        case "platform":
          return [139, 92, 246, 180]; // Lighter purple for platforms
        default:
          return [168, 85, 247, 180];
      }
    },
    radiusMinPixels: 4,
    radiusMaxPixels: 30,
    pickable: true,
    autoHighlight: true,
    highlightColor: [255, 255, 255, 200],
    stroked: true,
    lineWidthMinPixels: 1,
    getLineColor: (d) => {
      switch (d.type) {
        case "refinery":
          return [200, 130, 255, 255];
        case "oil_field":
          return [245, 158, 11, 255];
        case "platform":
          return [167, 139, 250, 255];
        default:
          return [200, 130, 255, 255];
      }
    },
    updateTriggers: {
      getPosition: [energy.length],
      getRadius: [energy.length],
      getFillColor: [energy.length],
      getLineColor: [energy.length],
    },
  });
}
