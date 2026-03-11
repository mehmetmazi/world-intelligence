import { IconLayer, LineLayer, TextLayer } from "@deck.gl/layers";
import { useStore } from "@/store";
import type { FlightEntity } from "@/store/types";
import { countryNameToFlag } from "@/lib/countryFlags";
import type { Layer } from "@deck.gl/core";

// Scale factor to make altitude visually prominent on the globe
// Cruising altitude ~10km * 15 = ~150km visual elevation
const ALTITUDE_SCALE = 15;

export function useFlightsLayers(): Layer[] {
  const flights = useStore((s) => s.flights);
  const visible = useStore((s) => s.layers.flights?.visible);

  if (!visible || flights.length === 0) return [];

  const airborne = flights.filter((d) => !d.onGround && d.altitude > 0);

  const iconLayer = new IconLayer<FlightEntity>({
    id: "flights-layer",
    data: flights,
    getPosition: (d) => [
      d.longitude,
      d.latitude,
      (d.altitude || 0) * ALTITUDE_SCALE,
    ],
    getIcon: () => ({
      url: "/icons/aircraft.svg",
      width: 64,
      height: 64,
      anchorY: 32,
    }),
    getSize: 24,
    getAngle: (d) => 360 - (d.heading || 0),
    sizeScale: 1,
    sizeMinPixels: 6,
    sizeMaxPixels: 36,
    billboard: true,
    pickable: true,
    autoHighlight: true,
    highlightColor: [0, 255, 255, 180],
    updateTriggers: {
      getPosition: [flights.length],
    },
  });

  // Altitude stalks — vertical lines from ground to aircraft
  const stalksLayer = new LineLayer<FlightEntity>({
    id: "flights-stalks-layer",
    data: airborne,
    getSourcePosition: (d) => [d.longitude, d.latitude, 0],
    getTargetPosition: (d) => [
      d.longitude,
      d.latitude,
      d.altitude * ALTITUDE_SCALE,
    ],
    getColor: [0, 255, 170, 40],
    getWidth: 1,
    widthMinPixels: 1,
    widthMaxPixels: 1,
    pickable: false,
    updateTriggers: {
      getSourcePosition: [airborne.length],
      getTargetPosition: [airborne.length],
    },
  });

  // Country flag emoji next to aircraft
  const flagLayer = new TextLayer<FlightEntity>({
    id: "flights-flags-layer",
    data: flights,
    getPosition: (d) => [
      d.longitude,
      d.latitude,
      (d.altitude || 0) * ALTITUDE_SCALE,
    ],
    getText: (d) => countryNameToFlag(d.originCountry),
    getSize: 14,
    getPixelOffset: [16, 0],
    billboard: true,
    pickable: false,
    fontFamily: "system-ui, sans-serif",
    updateTriggers: {
      getPosition: [flights.length],
    },
  });

  return [stalksLayer, iconLayer, flagLayer];
}
