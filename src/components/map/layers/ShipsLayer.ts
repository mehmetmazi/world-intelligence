import { ScatterplotLayer, TextLayer } from "@deck.gl/layers";
import { useStore } from "@/store";
import type { ShipEntity } from "@/store/types";
import { isoToFlagEmoji } from "@/lib/countryFlags";
import type { Layer } from "@deck.gl/core";

const TANKER_COLOR: [number, number, number, number] = [255, 160, 0, 200];
const SHIP_COLOR: [number, number, number, number] = [0, 204, 255, 180];

function isTanker(d: ShipEntity): boolean {
  const t = d.shipType?.toLowerCase() ?? "";
  return t === "tanker" || t === "lng carrier";
}

export function useShipsLayers(): Layer[] {
  const ships = useStore((s) => s.ships);
  const visible = useStore((s) => s.layers.ships?.visible);
  const shipFilter = useStore((s) => s.shipFilter);

  if (!visible || ships.length === 0) return [];

  const data = shipFilter === "tankers" ? ships.filter(isTanker) : ships;

  const dotLayer = new ScatterplotLayer<ShipEntity>({
    id: "ships-layer",
    data,
    getPosition: (d) => [d.longitude, d.latitude],
    getRadius: (d) => (isTanker(d) ? 5500 : 4000),
    getFillColor: (d) => (isTanker(d) ? TANKER_COLOR : SHIP_COLOR),
    getLineColor: (d) =>
      isTanker(d) ? [255, 200, 50, 255] : [0, 255, 255, 255],
    lineWidthMinPixels: 1,
    radiusMinPixels: 2,
    radiusMaxPixels: 10,
    pickable: true,
    autoHighlight: true,
    highlightColor: [0, 255, 255, 180],
    stroked: true,
    updateTriggers: {
      getPosition: [data.length],
      getFillColor: [shipFilter],
      getRadius: [shipFilter],
      getLineColor: [shipFilter],
    },
  });

  const flagLayer = new TextLayer<ShipEntity>({
    id: "ships-flags-layer",
    data,
    getPosition: (d) => [d.longitude, d.latitude],
    getText: (d) => isoToFlagEmoji(d.flag),
    getSize: 14,
    getPixelOffset: [12, 0],
    billboard: true,
    pickable: false,
    fontFamily: "system-ui, sans-serif",
    updateTriggers: {
      getPosition: [data.length],
    },
  });

  return [dotLayer, flagLayer];
}
