"use client";

import { useState, useCallback, useMemo, useEffect, Component, type ReactNode } from "react";
import { DeckGL } from "@deck.gl/react";
import { _GlobeView as GlobeView } from "@deck.gl/core";
import { TileLayer } from "@deck.gl/geo-layers";
import { BitmapLayer } from "@deck.gl/layers";
import { useStore } from "@/store";
import { INITIAL_VIEW_STATE, BASEMAP_OPTIONS, DEFAULT_BASEMAP_ID } from "@/lib/constants";
import { useFlightsLayers } from "./layers/FlightsLayer";
import { useShipsLayers } from "./layers/ShipsLayer";
import { useSatellitesLayer } from "./layers/SatellitesLayer";
import { useEarthquakesLayer } from "./layers/EarthquakesLayer";
import { useFiresLayer } from "./layers/FiresLayer";
import { useConflictsLayer } from "./layers/ConflictsLayer";
import { useCablesLayer } from "./layers/CablesLayer";
import { useEnergyLayer } from "./layers/EnergyLayer";
import { usePipelinesLayer } from "./layers/PipelinesLayer";
import { useWarSimLayers } from "./layers/WarSimLayer";
import { useDistanceLayers } from "./layers/DistanceLayer";
import Starfield from "./Starfield";
import type { PickingInfo } from "@deck.gl/core";

/** Check WebGL2 support once and cache */
function hasWebGL2(): boolean {
  try {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl2");
    return gl !== null;
  } catch {
    return false;
  }
}

class WebGLErrorBoundary extends Component<
  { children: ReactNode },
  { error: Error | null }
> {
  state: { error: Error | null } = { error: null };
  static getDerivedStateFromError(error: Error) {
    return { error };
  }
  render() {
    if (this.state.error) {
      return (
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#ff4444",
            fontFamily: "monospace",
            fontSize: 14,
            padding: 40,
            textAlign: "center",
          }}
        >
          WebGL initialization failed: {this.state.error.message}
        </div>
      );
    }
    return this.props.children;
  }
}

function GlobeMapInner() {
  const setCursorPosition = useStore((s) => s.setCursorPosition);
  const setSelectedEntity = useStore((s) => s.setSelectedEntity);
  const basemapId = useStore((s) => s.basemapId);
  const distanceToolActive = useStore((s) => s.distanceToolActive);
  const addDistancePoint = useStore((s) => s.addDistancePoint);
  const [viewState, setViewState] = useState(INITIAL_VIEW_STATE);

  const globeView = useMemo(
    () => new GlobeView({ id: "globe", resolution: 10 }),
    []
  );

  // Basemap tiles rendered on the 3D globe surface — switches dynamically
  const basemapUrl =
    BASEMAP_OPTIONS.find((o) => o.id === basemapId)?.url ??
    BASEMAP_OPTIONS.find((o) => o.id === DEFAULT_BASEMAP_ID)!.url;

  const basemapLayer = useMemo(
    () =>
      new TileLayer({
        id: "basemap",
        data: basemapUrl,
        minZoom: 0,
        maxZoom: 19,
        tileSize: 256,
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        renderSubLayers: (props: any) => {
          const {
            boundingBox: [[west, south], [east, north]],
          } = props.tile;
          return new BitmapLayer(props, {
            data: undefined,
            image: props.data,
            bounds: [west, south, east, north],
          });
        },
      }),
    [basemapUrl]
  );

  const cablesLayer = useCablesLayer();
  const pipelinesLayer = usePipelinesLayer();
  const conflictsLayer = useConflictsLayer();
  const firesLayer = useFiresLayer();
  const earthquakesLayer = useEarthquakesLayer();
  const shipsLayers = useShipsLayers();
  const flightsLayers = useFlightsLayers();
  const satellitesLayer = useSatellitesLayer();
  const energyLayer = useEnergyLayer();
  const warSimLayers = useWarSimLayers();
  const distanceLayers = useDistanceLayers();

  const layers = [
    basemapLayer,
    cablesLayer,
    pipelinesLayer,
    energyLayer,
    conflictsLayer,
    firesLayer,
    earthquakesLayer,
    ...shipsLayers,
    ...flightsLayers,
    satellitesLayer,
    ...warSimLayers,
    ...distanceLayers,
  ].filter(Boolean);

  const onHover = useCallback(
    (info: PickingInfo) => {
      if (info.coordinate) {
        setCursorPosition({
          lng: info.coordinate[0],
          lat: info.coordinate[1],
        });
      }
    },
    [setCursorPosition]
  );

  const onClick = useCallback(
    (info: PickingInfo) => {
      // Distance tool takes priority
      if (distanceToolActive && info.coordinate) {
        addDistancePoint({
          lng: info.coordinate[0],
          lat: info.coordinate[1],
        });
        return;
      }

      if (info.object && info.layer) {
        let layerId = info.layer.id
          .replace("-layer", "")
          .replace("-positions", "");
        // Normalize sub-layer IDs to parent layer
        if (layerId.startsWith("warsim-")) layerId = "warsim";
        if (layerId.startsWith("flights-")) layerId = "flights";
        if (layerId.startsWith("ships-")) layerId = "ships";
        setSelectedEntity({ layerId, data: info.object });
      } else {
        setSelectedEntity(null);
      }
    },
    [setSelectedEntity, distanceToolActive, addDistancePoint]
  );

  const getTooltip = useCallback((info: PickingInfo) => {
    if (!info.object) return null;
    const obj = info.object as Record<string, unknown>;
    // GeoJSON features store data in properties
    const props = (obj.properties as Record<string, unknown>) || {};
    const label =
      (obj.callsign as string) ||
      (obj.name as string) ||
      (props.name as string) ||
      (obj.icao24 as string) ||
      (obj.place as string) ||
      (obj.mmsi as string) ||
      "";
    return label ? { text: label, className: "deck-tooltip" } : null;
  }, []);

  return (
    <div style={{ position: "absolute", inset: 0, background: "#000" }}>
      <Starfield />
      <div className="atmosphere-glow" />
      <DeckGL
        views={globeView}
        viewState={viewState}
        onViewStateChange={({ viewState: vs }) =>
          setViewState(vs as typeof viewState)
        }
        controller={true}
        layers={layers}
        onHover={onHover}
        onClick={onClick}
        getTooltip={getTooltip}
        getCursor={() => (distanceToolActive ? "crosshair" : "grab")}
      />
    </div>
  );
}

export default function GlobeMap() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(hasWebGL2());
  }, []);

  if (!ready) {
    return (
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "#000",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#00ffaa",
          fontFamily: "monospace",
          fontSize: 14,
        }}
      >
        Initializing WebGL...
      </div>
    );
  }

  return (
    <WebGLErrorBoundary>
      <GlobeMapInner />
    </WebGLErrorBoundary>
  );
}
